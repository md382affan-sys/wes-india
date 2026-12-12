param(
    [switch]$DryRun
)

$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Net.Http
$projectRoot = Split-Path -Parent $PSScriptRoot
$extractionRoot = Join-Path $projectRoot "docs\content-extraction"
$mediaRoot = Join-Path $projectRoot "public\media\original"
$logPath = Join-Path $projectRoot "scripts\original-media-audit.csv"

New-Item -ItemType Directory -Force -Path $mediaRoot | Out-Null

$records = Get-ChildItem $extractionRoot -Recurse -Filter *.md
$urls = [System.Collections.Generic.HashSet[string]]::new([System.StringComparer]::OrdinalIgnoreCase)

foreach ($record in $records) {
    $text = [System.IO.File]::ReadAllText($record.FullName)
    foreach ($match in [regex]::Matches($text, '(?:src|href)="(https?://[^"\s]+)"')) {
        $url = $match.Groups[1].Value.Replace("&amp;", "&")
        if ($url -match '^https://(?:www\.)?wazireducationsociety\.org/(?:wp-content/uploads|wp-includes)/') {
            $urls.Add($url) | Out-Null
        }
    }
    foreach ($match in [regex]::Matches($text, 'srcset="([^"]*)"')) {
        foreach ($entry in $match.Groups[1].Value.Split(",")) {
            $url = (($entry.Trim() -split '\s+', 2)[0]).Replace("&amp;", "&")
            if ($url -match '^https://(?:www\.)?wazireducationsociety\.org/(?:wp-content/uploads|wp-includes)/') {
                $urls.Add($url) | Out-Null
            }
        }
    }
}

$client = [System.Net.Http.HttpClient]::new()
$client.Timeout = [TimeSpan]::FromSeconds(45)
$client.DefaultRequestHeaders.UserAgent.ParseAdd("WESIndiaMediaAudit/1.0")
$auditRows = [System.Collections.Generic.List[object]]::new()
$downloaded = 0
$failed = 0
$skipped = 0

foreach ($url in $urls) {
    try {
        $uri = [System.Uri]::new($url)
        $relativePath = $uri.AbsolutePath.TrimStart("/")
        $relativePath = [uri]::UnescapeDataString($relativePath)
        $destination = Join-Path $mediaRoot $relativePath
        $directory = Split-Path -Parent $destination

        if ([System.IO.File]::Exists($destination)) {
            $skipped++
            $auditRows.Add([pscustomobject]@{
                Url = $url
                LocalPath = "/" + $relativePath.Replace("\", "/")
                Status = "exists"
                Bytes = (Get-Item $destination).Length
            })
            continue
        }

        if ($DryRun) {
            $auditRows.Add([pscustomobject]@{
                Url = $url
                LocalPath = "/" + $relativePath.Replace("\", "/")
                Status = "would-download"
                Bytes = 0
            })
            continue
        }

        New-Item -ItemType Directory -Force -Path $directory | Out-Null
        $response = $client.GetAsync($url).GetAwaiter().GetResult()
        if (-not $response.IsSuccessStatusCode) {
            $failed++
            $auditRows.Add([pscustomobject]@{
                Url = $url
                LocalPath = "/" + $relativePath.Replace("\", "/")
                Status = "http-$([int]$response.StatusCode)"
                Bytes = 0
            })
            continue
        }

        $bytes = $response.Content.ReadAsByteArrayAsync().GetAwaiter().GetResult()
        [System.IO.File]::WriteAllBytes($destination, $bytes)
        $downloaded++
        $auditRows.Add([pscustomobject]@{
            Url = $url
            LocalPath = "/" + $relativePath.Replace("\", "/")
            Status = "downloaded"
            Bytes = $bytes.Length
        })
    } catch {
        $failed++
        $auditRows.Add([pscustomobject]@{
            Url = $url
            LocalPath = ""
            Status = "error"
            Bytes = 0
        })
    }
}

$auditRows | Export-Csv -NoTypeInformation -Encoding UTF8 -Path $logPath
$client.Dispose()

[pscustomobject]@{
    UniqueUrls = $urls.Count
    Downloaded = $downloaded
    Existing = $skipped
    Failed = $failed
    AuditLog = $logPath
} | Format-Table -AutoSize
