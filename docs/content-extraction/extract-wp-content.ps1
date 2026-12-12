param(
    [Parameter(Mandatory = $true)]
    [ValidateSet('pages', 'posts')]
    [string]$Collection,

    [ValidateRange(1, 20)]
    [int]$BatchSize = 10
)

$ErrorActionPreference = 'Stop'
$projectRoot = [System.IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..\..'))
$basePath = Join-Path $PSScriptRoot $Collection
$apiBase = 'https://www.wazireducationsociety.org/wp-json/wp/v2'
$progressPath = Join-Path $PSScriptRoot 'EXTRACTION-PROGRESS.md'
$indexPath = Join-Path $PSScriptRoot 'CONTENT-EXTRACTION-INDEX.md'
$authorMap = @{}
$categoryMap = @{}
$tagMap = @{}
$parentMap = @{}

function Invoke-WpJson {
    param([string]$Uri)

    try {
        $response = Invoke-WebRequest -Uri $Uri -Method Get -UseBasicParsing -TimeoutSec 120
        $data = ConvertFrom-Json -InputObject $response.Content
        if ($response.StatusCode -ne 200 -or $null -eq $data) {
            throw "Unexpected API response status or empty JSON from $Uri"
        }

        return [pscustomobject]@{
            Data = @($data)
            Headers = $response.Headers
            Status = [int]$response.StatusCode
        }
    }
    catch {
        $status = 'unknown'
        $body = ''
        if ($_.Exception.Response) {
            try {
                $status = [int]$_.Exception.Response.StatusCode
                $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
                $body = $reader.ReadToEnd()
                $reader.Dispose()
            }
            catch {
                $body = ''
            }
        }
        if ($body.Length -gt 500) {
            $body = $body.Substring(0, 500)
        }
        throw "GET $Uri failed (HTTP $status): $($_.Exception.Message) $body"
    }
}

function Quote-Yaml {
    param([AllowNull()][object]$Value)
    if ($null -eq $Value) {
        return 'null'
    }
    return (ConvertTo-Json -InputObject ([string]$Value) -Compress)
}

function ConvertTo-YamlFlow {
    param([object[]]$Values)
    $parts = @()
    foreach ($value in $Values) {
        $parts += (Quote-Yaml $value)
    }
    return '[' + ($parts -join ', ') + ']'
}

function Resolve-Names {
    param([object[]]$Ids, [hashtable]$Lookup)
    $names = @()
    foreach ($id in $Ids) {
        $key = [string]$id
        if ($Lookup.ContainsKey($key)) {
            $names += $Lookup[$key]
        }
        else {
            $names += "Unresolved ID $key"
        }
    }
    return ,$names
}

function Get-VerifiedCount {
    param([string]$Path)
    $count = 0
    foreach ($file in (Get-ChildItem -LiteralPath $Path -Filter '*.md' -File -Recurse -ErrorAction SilentlyContinue)) {
        $text = [System.IO.File]::ReadAllText($file.FullName)
        if ($text.Contains('extraction_status: "complete"')) {
            $count++
        }
    }
    return $count
}

function Add-ProgressIssue {
    param([ValidateSet('Failed request', 'Manual review')][string]$Kind, [string]$Message)
    $text = [System.IO.File]::ReadAllText($progressPath)
    $entry = '- ' + $Kind + ': ' + (Get-Date -Format 'yyyy-MM-dd HH:mm:ss') + ' - ' + $Message
    if ($text.Contains('- None recorded yet.')) {
        $text = $text.Replace('- None recorded yet.', $entry)
    }
    else {
        $text += [Environment]::NewLine + $entry + [Environment]::NewLine
    }
    [System.IO.File]::WriteAllText($progressPath, $text, (New-Object System.Text.UTF8Encoding($false)))
}

function Update-Progress {
    param(
        [string]$Type,
        [int]$BatchNumber,
        [int]$BatchCount,
        [int]$BatchSize,
        [int]$Saved,
        [string]$Result
    )

    $pagesDone = Get-VerifiedCount (Join-Path $PSScriptRoot 'pages')
    $postsDone = Get-VerifiedCount (Join-Path $PSScriptRoot 'posts')
    $pagesRemaining = [Math]::Max(0, 53 - $pagesDone)
    $postsRemaining = [Math]::Max(0, 500 - $postsDone)
    $failedCount = ([regex]::Matches([System.IO.File]::ReadAllText($progressPath), '(?m)^- Failed request:')).Count
    $manualCount = ([regex]::Matches([System.IO.File]::ReadAllText($progressPath), '(?m)^- Manual review:')).Count
    $text = [System.IO.File]::ReadAllText($progressPath)
    $text = [regex]::Replace($text, '(?m)^\| Pages \| \d+ \| \d+ \| \d+ \|\r?$', "| Pages | 53 | $pagesDone | $pagesRemaining |")
    $text = [regex]::Replace($text, '(?m)^\| Posts \| \d+ \| \d+ \| \d+ \|\r?$', "| Posts | 500 | $postsDone | $postsRemaining |")
    $text = [regex]::Replace($text, '(?m)^- Failed requests: \d+$', "- Failed requests: $failedCount")
    $text = [regex]::Replace($text, '(?m)^- Records requiring manual review: \d+$', "- Records requiring manual review: $manualCount")
    $text = [regex]::Replace($text, '(?m)^Last updated:.*$', ('Last updated: ' + (Get-Date -Format 'yyyy-MM-dd HH:mm:ss')))

    $display = if ($Type -eq 'pages') { 'Pages' } else { 'Posts' }
    $batchLine = "| $display | $BatchNumber | page=$BatchNumber, per_page=$BatchSize | $Saved | $Result |"
    $rowPattern = '(?m)^\| ' + [regex]::Escape($display) + ' \| ' + $BatchNumber + ' \|.*\r?$'
    if ([regex]::IsMatch($text, $rowPattern)) {
        $text = [regex]::Replace($text, $rowPattern, [System.Text.RegularExpressions.MatchEvaluator]{ param($match) $batchLine })
    }
    elseif ([regex]::IsMatch($text, '(?m)^\| Not started \| — \| — \| 0 \| — \|\r?$')) {
        $text = [regex]::Replace($text, '(?m)^\| Not started \| — \| — \| 0 \| — \|\r?$', $batchLine)
    }
    else {
        $text = $text.Replace('## Failed requests / manual review', $batchLine + [Environment]::NewLine + [Environment]::NewLine + '## Failed requests / manual review')
    }
    [System.IO.File]::WriteAllText($progressPath, $text, (New-Object System.Text.UTF8Encoding($false)))
}

function Write-Index {
    $pagesPath = Join-Path $PSScriptRoot 'pages'
    $postsPath = Join-Path $PSScriptRoot 'posts'
    $lines = New-Object System.Collections.Generic.List[string]
    $pages = @(Get-ChildItem -LiteralPath $pagesPath -Filter '*.md' -File -ErrorAction SilentlyContinue | Sort-Object Name)
    $posts = @(Get-ChildItem -LiteralPath $postsPath -Filter '*.md' -File -Recurse -ErrorAction SilentlyContinue | Sort-Object DirectoryName, Name)

    $lines.Add('# WES Website Content Extraction Index')
    $lines.Add('')
    $lines.Add('Source: public WordPress REST API. Every record links to its source URL and preserves the complete API `content.rendered` HTML when available.')
    $lines.Add('')
    $lines.Add("## Pages ($((Get-VerifiedCount $pagesPath))/53 verified)")
    $lines.Add('')
    foreach ($file in $pages) {
        $fileText = [System.IO.File]::ReadAllText($file.FullName)
        $heading = [regex]::Match($fileText, '(?m)^# (.+)$')
        $title = if ($heading.Success) { $heading.Groups[1].Value.TrimEnd("`r") } else { 'Title unavailable' }
        $id = [System.IO.Path]::GetFileNameWithoutExtension($file.Name)
        $lines.Add("- [ID $id](./pages/$id.md) - $title")
    }
    if ($pages.Count -eq 0) {
        $lines.Add('- No page records saved yet.')
    }
    $lines.Add('')
    $lines.Add("## Posts ($((Get-VerifiedCount $postsPath))/500 verified)")
    $lines.Add('')
    $years = @(Get-ChildItem -LiteralPath $postsPath -Directory -ErrorAction SilentlyContinue | Sort-Object Name -Descending)
    foreach ($year in $years) {
        $lines.Add("### $($year.Name)")
        foreach ($file in (Get-ChildItem -LiteralPath $year.FullName -Filter '*.md' -File | Sort-Object Name)) {
            $fileText = [System.IO.File]::ReadAllText($file.FullName)
            $heading = [regex]::Match($fileText, '(?m)^# (.+)$')
            $title = if ($heading.Success) { $heading.Groups[1].Value.TrimEnd("`r") } else { 'Title unavailable' }
            $id = [System.IO.Path]::GetFileNameWithoutExtension($file.Name)
            $relativeYear = [System.IO.Path]::GetFileName($year.FullName)
            $lines.Add("- [ID $id](./posts/$relativeYear/$id.md) - $title")
        }
        $lines.Add('')
    }
    if ($posts.Count -eq 0) {
        $lines.Add('- No post records saved yet.')
        $lines.Add('')
    }
    $lines.Add('## Related audit references')
    $lines.Add('')
    $lines.Add('- [Website content inventory](../../WEBSITE-CONTENT-INVENTORY.md)')
    $lines.Add('- [Post URL index](../../WEBSITE-POST-URL-INDEX.md)')
    $lines.Add('- [REST API diagnostic](./REST-API-DIAGNOSTIC.md)')
    $lines.Add('- [Extraction progress](./EXTRACTION-PROGRESS.md)')
    [System.IO.File]::WriteAllText($indexPath, ([string]::Join([Environment]::NewLine, $lines)), (New-Object System.Text.UTF8Encoding($false)))
}

function Save-Record {
    param([object]$Record, [string]$Type)

    if ($Record.status -ne 'publish') {
        throw "Record $($Record.id) has unexpected status '$($Record.status)'"
    }
    if ($null -eq $Record.content -or $Record.content.PSObject.Properties.Name -notcontains 'rendered') {
        throw "Record $($Record.id) has no content.rendered field"
    }

    $html = [string]$Record.content.rendered
    $titleField = [string]$Record.title.rendered
    $title = [System.Net.WebUtility]::HtmlDecode($titleField)
    $authorId = [string]$Record.author
    $authorName = 'Not supplied'
    if ($authorMap.ContainsKey($authorId)) {
        $authorName = $authorMap[$authorId]
    }

    $categoryIds = @()
    $tagIds = @()
    if ($Record.PSObject.Properties.Name -contains 'categories' -and $null -ne $Record.categories) {
        $categoryIds = @($Record.categories)
    }
    if ($Record.PSObject.Properties.Name -contains 'tags' -and $null -ne $Record.tags) {
        $tagIds = @($Record.tags)
    }
    $categoryNames = Resolve-Names $categoryIds $categoryMap
    $tagNames = Resolve-Names $tagIds $tagMap
    $parentId = 'null'
    $parentTitle = 'null'
    if ($Record.PSObject.Properties.Name -contains 'parent' -and $null -ne $Record.parent -and [int]$Record.parent -gt 0) {
        $parentId = [string]$Record.parent
        if ($parentMap.ContainsKey($parentId)) {
            $parentTitle = Quote-Yaml $parentMap[$parentId]
        }
    }

    $hashObject = [System.Security.Cryptography.SHA256]::Create()
    $contentHash = [BitConverter]::ToString($hashObject.ComputeHash([System.Text.Encoding]::UTF8.GetBytes($html))).Replace('-', '').ToLowerInvariant()
    $hashObject.Dispose()
    $extractionStatus = if ($html.Length -gt 0) { 'complete' } else { 'needs_manual_review' }
    $year = 'unknown'
    if ($Record.date -and $Record.date.Length -ge 4) {
        $year = $Record.date.Substring(0, 4)
    }
    if ($Type -eq 'pages') {
        $recordFolder = Join-Path $PSScriptRoot 'pages'
    }
    else {
        $recordFolder = Join-Path (Join-Path $PSScriptRoot 'posts') $year
    }
    if (!(Test-Path -LiteralPath $recordFolder)) {
        New-Item -ItemType Directory -Path $recordFolder | Out-Null
    }
    $recordPath = Join-Path $recordFolder ($Record.id.ToString() + '.md')
    if ($Type -eq 'pages') {
        $relativePath = "./pages/$($Record.id).md"
    }
    else {
        $relativePath = "./posts/$year/$($Record.id).md"
    }

    if (Test-Path -LiteralPath $recordPath) {
        $existing = [System.IO.File]::ReadAllText($recordPath)
        if ($existing.Contains($contentHash) -and $existing.Contains([string]$Record.link)) {
            return [pscustomobject]@{ Complete = ($existing.Contains('extraction_status: "complete"')); Path = $relativePath; Existing = $true }
        }
        throw "Refusing to overwrite a different existing record at $recordPath"
    }

    $fields = New-Object System.Collections.Generic.List[string]
    $fields.Add('---')
    $fields.Add('record_type: ' + (Quote-Yaml $Type))
    $fields.Add('id: ' + [string]$Record.id)
    $fields.Add('slug: ' + (Quote-Yaml $Record.slug))
    $fields.Add('url: ' + (Quote-Yaml $Record.link))
    $fields.Add('title: ' + (Quote-Yaml $title))
    $fields.Add('title_rendered_field: ' + (Quote-Yaml $titleField))
    $fields.Add('date: ' + (Quote-Yaml $Record.date))
    $fields.Add('date_gmt: ' + (Quote-Yaml $Record.date_gmt))
    $fields.Add('modified: ' + (Quote-Yaml $Record.modified))
    $fields.Add('modified_gmt: ' + (Quote-Yaml $Record.modified_gmt))
    $fields.Add('status: ' + (Quote-Yaml $Record.status))
    $fields.Add('author_id: ' + $authorId)
    $fields.Add('author_name: ' + (Quote-Yaml $authorName))
    $fields.Add('parent_id: ' + $parentId)
    $fields.Add('parent_title: ' + $parentTitle)
    $fields.Add('category_ids: ' + (ConvertTo-YamlFlow $categoryIds))
    $fields.Add('category_names: ' + (ConvertTo-YamlFlow $categoryNames))
    $fields.Add('tag_ids: ' + (ConvertTo-YamlFlow $tagIds))
    $fields.Add('tag_names: ' + (ConvertTo-YamlFlow $tagNames))
    $fields.Add('excerpt_rendered: ' + (Quote-Yaml $Record.excerpt.rendered))
    $fields.Add('extraction_status: ' + (Quote-Yaml $extractionStatus))
    $fields.Add('content_sha256: ' + (Quote-Yaml $contentHash))
    $fields.Add('source_api: ' + (Quote-Yaml ($apiBase + '/' + $Type + '/' + $Record.id)))
    $fields.Add('---')
    $fields.Add('')
    $fields.Add('# ' + $title)
    $fields.Add('')
    $fields.Add('## Original content (`content.rendered`)')
    $fields.Add('')

    $longestFence = 0
    foreach ($match in [regex]::Matches($html, '`+')) {
        if ($match.Length -gt $longestFence) {
            $longestFence = $match.Length
        }
    }
    $fence = [string]::new([char]96, [Math]::Max(3, $longestFence + 1))
    $fields.Add($fence + 'html')
    $fields.Add($html)
    $fields.Add($fence)
    $document = [string]::Join([Environment]::NewLine, $fields)
    [System.IO.File]::WriteAllText($recordPath, $document, (New-Object System.Text.UTF8Encoding($false)))

    $saved = [System.IO.File]::ReadAllText($recordPath)
    if (!$saved.Contains($contentHash) -or !$saved.Contains([string]$Record.link) -or !$saved.Contains($html)) {
        throw "Read-back verification failed for record $($Record.id)"
    }
    return [pscustomobject]@{ Complete = ($extractionStatus -eq 'complete'); Path = $relativePath; Existing = $false }
}

if (!(Test-Path -LiteralPath $progressPath) -or !(Test-Path -LiteralPath $indexPath)) {
    throw 'Progress or index file is missing; refusing to run without the extraction tracking files.'
}

try {
    $users = Invoke-WpJson "$apiBase/users?per_page=100&_fields=id,name,slug"
    foreach ($user in $users.Data) {
        $authorMap[[string]$user.id] = [System.Net.WebUtility]::HtmlDecode([string]$user.name)
    }
}
catch {
    Add-ProgressIssue 'Manual review' "Author lookup unavailable: $($_.Exception.Message)"
}

if ($Collection -eq 'posts') {
    foreach ($lookupName in @('categories', 'tags')) {
        try {
            $lookup = Invoke-WpJson "$apiBase/$lookupName`?per_page=100&_fields=id,name,slug"
            foreach ($value in $lookup.Data) {
                if ($lookupName -eq 'categories') {
                    $categoryMap[[string]$value.id] = [System.Net.WebUtility]::HtmlDecode([string]$value.name)
                }
                else {
                    $tagMap[[string]$value.id] = [System.Net.WebUtility]::HtmlDecode([string]$value.name)
                }
            }
        }
        catch {
            Add-ProgressIssue 'Manual review' "$lookupName lookup unavailable: $($_.Exception.Message)"
        }
    }
}
else {
    try {
        $parents = Invoke-WpJson "$apiBase/pages?per_page=100&_fields=id,title"
        foreach ($parent in $parents.Data) {
            $parentMap[[string]$parent.id] = [System.Net.WebUtility]::HtmlDecode([string]$parent.title.rendered)
        }
    }
    catch {
        Add-ProgressIssue 'Manual review' "Page parent-title lookup unavailable: $($_.Exception.Message)"
    }
}

$route = $Collection
$fields = if ($Collection -eq 'pages') {
    'id,slug,link,title,content,date,date_gmt,modified,modified_gmt,status,parent,author,excerpt'
}
else {
    'id,slug,link,title,content,date,date_gmt,modified,modified_gmt,status,author,excerpt,categories,tags'
}

$countResponse = Invoke-WpJson "$apiBase/$route`?per_page=$BatchSize&_fields=id,slug,title"
$totalRecords = [int]$countResponse.Headers['X-WP-Total']
$totalBatches = [int]$countResponse.Headers['X-WP-TotalPages']
if ($totalRecords -le 0 -or $totalBatches -le 0) {
    throw "API did not return valid pagination totals for $Collection."
}

for ($batch = 1; $batch -le $totalBatches; $batch++) {
    $expected = [Math]::Min($BatchSize, $totalRecords - (($batch - 1) * $BatchSize))
    $uri = "$apiBase/$route`?per_page=$BatchSize&page=$batch`&_fields=$fields"
    $savedCount = 0
    $completeCount = 0
    $batchResult = 'complete'
    $records = @()

    try {
        $response = Invoke-WpJson $uri
        if ($response.Data.Count -ne $expected) {
            throw "Expected $expected records, received $($response.Data.Count)"
        }
        $records = @($response.Data)
    }
    catch {
        $batchResult = 'individual retry'
        Add-ProgressIssue 'Failed request' "$uri - $($_.Exception.Message). Retrying records individually."
        $firstRecord = (($batch - 1) * $BatchSize) + 1
        $lastRecord = $firstRecord + $expected - 1
        for ($recordPage = $firstRecord; $recordPage -le $lastRecord; $recordPage++) {
            try {
                $singleUri = "$apiBase/$route`?per_page=1&page=$recordPage`&_fields=$fields"
                $single = Invoke-WpJson $singleUri
                if ($single.Data.Count -ne 1) {
                    throw "Expected one record, received $($single.Data.Count)"
                }
                $result = Save-Record $single.Data[0] $Collection
                if ($result.Complete) {
                    $completeCount++
                }
                $savedCount++
            }
            catch {
                $batchResult = 'partial - manual review required'
                Add-ProgressIssue 'Manual review' "$Collection record position $recordPage failed: $($_.Exception.Message)"
            }
        }
    }

    if ($records.Count -gt 0) {
        foreach ($record in $records) {
            try {
                $result = Save-Record $record $Collection
                if ($result.Complete) {
                    $completeCount++
                }
                else {
                    $batchResult = 'saved with empty content - manual review required'
                    Add-ProgressIssue 'Manual review' "$Collection ID $($record.id) has empty content.rendered; source metadata was saved but the record is not counted complete."
                }
                $savedCount++
            }
            catch {
                $batchResult = 'partial - manual review required'
                Add-ProgressIssue 'Manual review' "$Collection ID $($record.id) could not be verified: $($_.Exception.Message)"
            }
        }
    }

    Update-Progress $Collection $batch $totalBatches $BatchSize $savedCount $batchResult
    Write-Index
    Write-Output ("{0} batch {1}/{2}: saved={3}, complete={4}, result={5}" -f $Collection, $batch, $totalBatches, $savedCount, $completeCount, $batchResult)
}
