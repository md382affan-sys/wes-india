# WES Website WordPress REST API Diagnostic

## Summary

Tested 7 December 2026 with unauthenticated, read-only `GET` requests to the public site. The WordPress REST API is enabled and publicly accessible for published pages and posts. The earlier HTTP 500 is reproducible on larger page-list requests that include full content, but not on the collection endpoints or smaller content batches.

The site returns only WordPress's generic critical-error page for the failing requests. The public response does not identify the PHP exception, plugin, resource limit, or other server-side cause. No authentication, security bypass, or settings change was attempted.

## Requested endpoints

| Endpoint | HTTP status | Observed response |
|---|---:|---|
| `https://www.wazireducationsociety.org/wp-json/` | 200 | JSON index; it advertises the `wp/v2` namespace and the public routes. |
| `https://www.wazireducationsociety.org/wp-json/wp/v2/pages` | 200 | JSON array with 10 records on the default first page. Response headers: `X-WP-Total: 53`, `X-WP-TotalPages: 6`. |
| `https://www.wazireducationsociety.org/wp-json/wp/v2/posts` | 200 | JSON array with 10 records on the default first page. Response headers: `X-WP-Total: 500`, `X-WP-TotalPages: 50`. |

The returned page and post records include `status: "publish"` in the tested samples. Full rendered page/post content is present in the JSON when requested.

## Pagination test

Tested:

- `GET /wp-json/wp/v2/posts?per_page=2&page=1` -> HTTP 200; 2 records; `X-WP-Total: 500`; `X-WP-TotalPages: 250`; first record ID `9970`.
- `GET /wp-json/wp/v2/posts?per_page=2&page=2` -> HTTP 200; 2 records; same total headers; first record ID `9926`.

The records differ between pages, so public post pagination works. A page-content request using `per_page=10&page=2` also returned HTTP 200 and 10 page records, demonstrating that page pagination can be used as well.

## Reproduction of the earlier HTTP 500

The earlier failing request was:

`GET https://www.wazireducationsociety.org/wp-json/wp/v2/pages?per_page=100&_fields=slug,link,title,content,date,excerpt,parent,status`

It returned HTTP 500 with `Content-Type: text/html; charset=UTF-8`. The response title is **“WordPress › Error”** and the exact visible error message is:

> There has been a critical error on this website.

The page also displays the link text “Learn more about troubleshooting WordPress.” linking to `https://wordpress.org/documentation/article/faq-troubleshooting/`.

The response contains the standard WordPress error page, not a REST JSON error object or a detailed PHP diagnostic. The response still included `X-WP-Total: 53` and `X-WP-TotalPages: 1`.

## Follow-up request comparisons

| Request | HTTP status | Result |
|---|---:|---|
| `/wp-json/wp/v2/pages?per_page=100&_fields=id,slug,title` | 200 | 53 records; titles/slugs/IDs are retrievable in one response when content is excluded. |
| `/wp-json/wp/v2/pages?per_page=10&_fields=slug,link,title,content,date,excerpt,parent,status` | 200 | 10 records with rendered content; total 53; 6 pages. |
| `/wp-json/wp/v2/pages?per_page=20&_fields=slug,link,title,content,date,excerpt,parent,status` | 200 | 20 records with rendered content; total 53; 3 pages. |
| `/wp-json/wp/v2/pages?per_page=10&page=2&_fields=slug,link,title,content,date,excerpt,parent,status` | 200 | 10 records with rendered content from the next page. |
| `/wp-json/wp/v2/pages?per_page=50&_fields=slug,link,title,content,date,excerpt,parent,status` | 500 | Same generic WordPress critical-error response. |
| `/wp-json/wp/v2/pages?per_page=100` | 500 | Same generic WordPress critical-error response when the larger response includes the default fields/content. |

These comparisons show the failure is not caused by the REST API being globally disabled, nor by `per_page=100` alone: a 100-record request with only ID, slug and title succeeded. The failure correlates with larger page requests that include full/default content. Smaller content batches succeeded, including a 20-record response of approximately 605 KB.

The precise server-side fault cannot be determined from public responses. In particular, the results do not prove whether the cause is a specific page's content, request processing, a plugin, or a server resource limit. No server logs are available through these public GET requests.

## Findings

- **API disabled?** No. The root index and `wp/v2` collection endpoints returned HTTP 200.
- **Restricted or blocked?** No restriction blocked the tested unauthenticated GET requests for published content. The API index advertises routes, and both collections returned public records.
- **Are pages accessible through the API?** Yes. The pages collection returned published pages, titles and rendered content. Use pagination for larger content responses.
- **Are posts accessible through the API?** Yes. The posts collection returned published post records and rendered content.
- **Does pagination work?** Yes. Post requests for pages 1 and 2 returned HTTP 200 and different records; the API reported total counts and page counts. Page pagination also returned the next batch successfully.
- **What failed?** The bulk page request with full/default content at `per_page=50` or `per_page=100` returned HTTP 500 and the generic critical-error page. A minimal-field 100-record query and full-content queries at 10 or 20 records succeeded.

## Recommended extraction method

Use the public REST API in conservative batches rather than requesting all page content at once:

1. Request `GET /wp-json/wp/v2/pages?per_page=10&page=1&_fields=id,slug,link,title,date,modified,status,parent,excerpt,content`.
2. Increment `page` until all pages are retrieved, following `X-WP-TotalPages` and checking each response status.
3. Use the same pattern for posts, starting with `GET /wp-json/wp/v2/posts?per_page=10&page=1&_fields=id,slug,link,title,date,modified,status,excerpt,content,categories,tags`.
4. Preserve `content.rendered` as source markup and extract visible text from it without fetching image or video assets. Keep article metadata and page/post IDs alongside the text.
5. If any batch returns a non-200 response, record the endpoint and response and retry only by reducing the batch size; do not bypass the site or change its settings.

At 10 records per response, the reported collection totals imply 6 page batches and 50 post batches. Sitemaps remain useful as a URL inventory, but the REST API is the more direct source for published content and metadata.
