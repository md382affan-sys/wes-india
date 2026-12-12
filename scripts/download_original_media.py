import csv
import re
import sys
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path


PROJECT_ROOT = Path(__file__).resolve().parent.parent
EXTRACTION_ROOT = PROJECT_ROOT / "docs" / "content-extraction"
MEDIA_ROOT = PROJECT_ROOT / "public" / "media" / "original"
AUDIT_PATH = PROJECT_ROOT / "scripts" / "original-media-audit.csv"
HOSTS = {"www.wazireducationsociety.org", "wazireducationsociety.org"}


def recorded_urls():
    urls = set()
    pattern = re.compile(r'(?:src|href)="(https?://[^"\s]+)"', re.I)
    srcset_pattern = re.compile(r'srcset="([^"]*)"', re.I)

    for markdown in EXTRACTION_ROOT.rglob("*.md"):
        text = markdown.read_text(encoding="utf-8", errors="replace")
        for match in pattern.findall(text):
            urls.add(match.replace("&amp;", "&"))
        for srcset in srcset_pattern.findall(text):
            for entry in srcset.split(","):
                source = entry.strip().split()[0] if entry.strip() else ""
                if source:
                    urls.add(source.replace("&amp;", "&"))

    original_media = set()
    for url in urls:
        parsed = urllib.parse.urlparse(url)
        if parsed.hostname in HOSTS and (
            parsed.path.startswith("/wp-content/uploads/")
            or parsed.path.startswith("/wp-includes/")
        ):
            original_media.add(url)
    return sorted(original_media)


def download(url):
    parsed = urllib.parse.urlparse(url)
    relative_path = urllib.parse.unquote(parsed.path).lstrip("/")
    destination = MEDIA_ROOT / Path(relative_path)

    if destination.is_file():
        return {
            "Url": url,
            "LocalPath": "/" + relative_path.replace("\\", "/"),
            "Status": "exists",
            "Bytes": destination.stat().st_size,
        }

    try:
        destination.parent.mkdir(parents=True, exist_ok=True)
        request = urllib.request.Request(
            url,
            headers={"User-Agent": "WESIndiaMediaAudit/1.0"},
        )
        with urllib.request.urlopen(request, timeout=30) as response:
            if response.status != 200:
                return {
                    "Url": url,
                    "LocalPath": "/" + relative_path.replace("\\", "/"),
                    "Status": f"http-{response.status}",
                    "Bytes": 0,
                }
            data = response.read()
        destination.write_bytes(data)
        return {
            "Url": url,
            "LocalPath": "/" + relative_path.replace("\\", "/"),
            "Status": "downloaded",
            "Bytes": len(data),
        }
    except Exception:
        return {
            "Url": url,
            "LocalPath": "/" + relative_path.replace("\\", "/"),
            "Status": "error",
            "Bytes": 0,
        }


def main():
    dry_run = "--dry-run" in sys.argv
    urls = recorded_urls()
    if dry_run:
        print(f"Unique WordPress media URLs: {len(urls)}")
        return

    MEDIA_ROOT.mkdir(parents=True, exist_ok=True)
    rows = []
    with ThreadPoolExecutor(max_workers=16) as executor:
        futures = [executor.submit(download, url) for url in urls]
        for index, future in enumerate(as_completed(futures), start=1):
            rows.append(future.result())
            if index % 100 == 0 or index == len(futures):
                print(f"Processed {index}/{len(futures)}")

    with AUDIT_PATH.open("w", newline="", encoding="utf-8") as output:
        writer = csv.DictWriter(
            output,
            fieldnames=["Url", "LocalPath", "Status", "Bytes"],
        )
        writer.writeheader()
        writer.writerows(rows)

    counts = {
        status: sum(row["Status"] == status for row in rows)
        for status in ("downloaded", "exists", "error")
    }
    counts.update(
        {
            status: sum(row["Status"].startswith("http-") for row in rows)
            for status in ("http",)
        }
    )
    print(
        f"UniqueUrls={len(urls)} "
        f"Downloaded={counts['downloaded']} "
        f"Existing={counts['exists']} "
        f"HTTPFailed={counts['http']} "
        f"Errors={counts['error']} "
        f"Audit={AUDIT_PATH}"
    )


if __name__ == "__main__":
    main()
