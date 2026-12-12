import re
import urllib.parse
from pathlib import Path


PROJECT_ROOT = Path(__file__).resolve().parent.parent
EXTRACTION_ROOT = PROJECT_ROOT / "docs" / "content-extraction"
MEDIA_ROOT = PROJECT_ROOT / "public" / "media" / "original"
HOSTS = {"www.wazireducationsociety.org", "wazireducationsociety.org"}

urls = set()
attribute_pattern = re.compile(r'(?:src|href)="(https?://[^"\s]+)"', re.I)
srcset_pattern = re.compile(r'srcset="([^"]*)"', re.I)

for markdown in EXTRACTION_ROOT.rglob("*.md"):
    text = markdown.read_text(encoding="utf-8", errors="replace")
    urls.update(
        match.replace("&amp;", "&")
        for match in attribute_pattern.findall(text)
    )
    for srcset in srcset_pattern.findall(text):
        for entry in srcset.split(","):
            if entry.strip():
                urls.add(entry.strip().split()[0].replace("&amp;", "&"))

media_urls = {
    url
    for url in urls
    if urllib.parse.urlparse(url).hostname in HOSTS
    and urllib.parse.urlparse(url).path.startswith("/wp-content/uploads/")
}

local_files = [file for file in MEDIA_ROOT.rglob("*") if file.is_file()]

recovered = 0
missing = 0
for url in media_urls:
    parsed = urllib.parse.urlparse(url)
    relative_path = urllib.parse.unquote(parsed.path).lstrip("/")
    if (MEDIA_ROOT / relative_path).is_file():
        recovered += 1
    else:
        missing += 1

print(f"UniqueImagesAndDocuments={len(media_urls)}")
print(f"Recovered={recovered}")
print(f"Missing={missing}")
print(f"LocalFiles={len(local_files)}")
print(f"LocalBytes={sum(file.stat().st_size for file in local_files)}")
