import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

const extractionRoot = path.join(process.cwd(), "docs", "content-extraction");
const sourceHost = "www.wazireducationsociety.org";

export const extractedCategories = [
  { path: "updates", name: "Updates", includes: ["Updates", "Updates: DPS", "Updates: CLAS", "Updates: WES Academy"] },
  { path: "impact-stories", name: "Impact Stories", includes: ["Impact Stories", "Impact Stories: Teachers", "Impact Stories: Parents", "Impact Stories: Volunteers", "Impact Stories: Students", "Impact Stories: CLAS"] },
  { path: "impact-stories/impact-stories-teachers", name: "Impact Stories: Teachers", includes: ["Impact Stories: Teachers"] },
  { path: "impact-stories/impact-stories-parents", name: "Impact Stories: Parents", includes: ["Impact Stories: Parents"] },
  { path: "impact-stories/impact-stories-volunteers", name: "Impact Stories: Volunteers", includes: ["Impact Stories: Volunteers"] },
  { path: "impact-stories/impact-stories-students", name: "Impact Stories: Students", includes: ["Impact Stories: Students"] },
  { path: "impact-stories/impact-stories-clas", name: "Impact Stories: CLAS", includes: ["Impact Stories: CLAS"] },
  { path: "mentorship-programme", name: "Mentorship Programme", includes: ["Mentorship Programme", "Our Mentee", "Our Mentors"] },
  { path: "mentorship-programme/our-mentee", name: "Our Mentee", includes: ["Our Mentee"] },
  { path: "mentorship-programme/our-mentors", name: "Our Mentors", includes: ["Our Mentors"] },
  { path: "updates/updates-dps", name: "Updates: DPS", includes: ["Updates: DPS"] },
  { path: "updates/updates-clas", name: "Updates: CLAS", includes: ["Updates: CLAS"] },
  { path: "updates/updates-wes-academy", name: "Updates: WES Academy", includes: ["Updates: WES Academy"] },
];

let pageRecords;
let postRecords;
let knownSourceRoutes;

function decodeValue(value) {
  const trimmed = value.trim();
  if (trimmed.startsWith("[")) {
    try {
      return JSON.parse(trimmed);
    } catch {
      return trimmed;
    }
  }
  if (trimmed.startsWith('"')) {
    try {
      return JSON.parse(trimmed);
    } catch {
      return trimmed.slice(1, -1);
    }
  }
  if (trimmed.startsWith("'") && trimmed.endsWith("'")) {
    return trimmed.slice(1, -1).replace(/''/g, "'");
  }
  return trimmed;
}

function readFields(markdown) {
  const frontmatter = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!frontmatter) return {};

  return Object.fromEntries(
    frontmatter[1]
      .split(/\r?\n/)
      .map((line) => line.match(/^([a-zA-Z0-9_]+):\s*(.*)$/))
      .filter(Boolean)
      .map(([, key, value]) => [key, decodeValue(value)])
  );
}

function readRenderedHtml(markdown) {
  const content = markdown.match(
    /## Original content \(`content\.rendered`\)\s*```html[^\r\n]*\r?\n([\s\S]*?)\r?\n```/
  );
  return content?.[1]?.trim() || "";
}

function normalizePathname(pathname) {
  const decoded = pathname
    .split("/")
    .map((segment) => {
      try {
        return decodeURIComponent(segment);
      } catch {
        return segment;
      }
    })
    .join("/");
  return decoded.replace(/\/+$/, "") || "/";
}

function walkMarkdownFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);
    return entry.isDirectory()
      ? walkMarkdownFiles(fullPath)
      : entry.isFile() && entry.name.endsWith(".md")
        ? [fullPath]
        : [];
  });
}

function loadRecords(directory, kind) {
  return walkMarkdownFiles(directory)
    .map((filePath) => {
      const markdown = readFileSync(filePath, "utf8");
      const fields = readFields(markdown);
      if (fields.status !== "publish" || !fields.url) return null;

      let url;
      try {
        url = new URL(fields.url);
      } catch {
        return null;
      }

      return {
        id: fields.id,
        kind,
        path: normalizePathname(url.pathname),
        title: fields.title || "",
        date: fields.date || "",
        excerpt: fields.excerpt_rendered || "",
        categories: Array.isArray(fields.category_names)
          ? fields.category_names
          : [],
        extractionStatus: fields.extraction_status || "",
        html: readRenderedHtml(markdown),
      };
    })
    .filter(Boolean);
}

export function getPageRecords() {
  if (!pageRecords) {
    pageRecords = loadRecords(path.join(extractionRoot, "pages"), "page");
  }
  return pageRecords;
}

export function getPostRecords() {
  if (!postRecords) {
    postRecords = loadRecords(path.join(extractionRoot, "posts"), "post")
      .sort((left, right) => right.date.localeCompare(left.date));
  }
  return postRecords;
}

export function findPageRecord(pathname) {
  const pathKey = normalizePathname(pathname);
  return getPageRecords().find((record) => record.path === pathKey) || null;
}

export function findPostRecord(pathname) {
  const pathKey = normalizePathname(pathname);
  return getPostRecords().find((record) => record.path === pathKey) || null;
}

export function findPostBySlug(slug) {
  const pathKey = normalizePathname(`/${slug}`);
  return findPostRecord(pathKey);
}

export function findCategoryRecord(slugParts) {
  const categoryPath = Array.isArray(slugParts) ? slugParts.join("/") : "";
  return extractedCategories.find((category) => category.path === categoryPath) || null;
}

export function getCategoryPostRecords(category) {
  const includedNames = new Set(category.includes);
  return getPostRecords().filter((post) =>
    post.categories.some((name) => includedNames.has(name))
  );
}

export function getCategoryRouteParams() {
  return extractedCategories.map((category) => ({
    slug: category.path.split("/"),
  }));
}

export function getContentRouteParams() {
  const routes = new Set(
    [...getPageRecords(), ...getPostRecords()]
      .map((record) => record.path)
      .filter((pathname) => pathname !== "/")
  );

  return [...routes].map((pathname) => ({
    slug: pathname.slice(1).split("/"),
  }));
}

function getAttribute(tag, name) {
  const attribute = tag.match(
    new RegExp(`\\b${name}\\s*=\\s*(["'])(.*?)\\1`, "i")
  );
  return attribute?.[2] || "";
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function getLocalMediaPath(rawUrl) {
  try {
    const url = new URL(rawUrl, `https://${sourceHost}`);
    if (
      (url.hostname !== sourceHost && url.hostname !== "wazireducationsociety.org") ||
      (!url.pathname.startsWith("/wp-content/uploads/") &&
        !url.pathname.startsWith("/wp-includes/"))
    ) {
      return null;
    }

    const relativePath = decodeURIComponent(url.pathname).replace(/^\/+/, "");
    const publicPath = `/media/original/${relativePath}`;
    const filePath = path.join(process.cwd(), "public", "media", "original", ...relativePath.split("/"));
    return existsSync(filePath) ? publicPath : null;
  } catch {
    return null;
  }
}

function replaceTagAttribute(tag, name, value) {
  if (!value) return tag;
  const escapedValue = escapeHtml(value);
  const pattern = new RegExp(`\\s${name}(?:\\s*=\\s*(["']).*?\\1)?`, "i");
  if (pattern.test(tag)) {
    return tag.replace(pattern, ` ${name}="${escapedValue}"`);
  }
  return tag.replace(/\s*\/?>$/, ` ${name}="${escapedValue}"`);
}

function renderSourceImage(tag) {
  const rawSrc = getAttribute(tag, "src");
  const localSrc = rawSrc ? getLocalMediaPath(rawSrc) : null;
  if (!localSrc) return mediaPlaceholder(tag, "image");

  let rendered = replaceTagAttribute(tag, "src", localSrc);
  const rawSrcset = getAttribute(tag, "srcset");
  if (rawSrcset) {
    const localSrcset = rawSrcset
      .split(",")
      .map((entry) => entry.trim())
      .map((entry) => {
        const [source, descriptor = ""] = entry.split(/\s+/);
        const localSource = getLocalMediaPath(source);
        return localSource ? `${localSource}${descriptor ? ` ${descriptor}` : ""}` : "";
      })
      .filter(Boolean)
      .join(", ");
    rendered = localSrcset
      ? replaceTagAttribute(rendered, "srcset", localSrcset)
      : rendered.replace(/\s+srcset\s*=\s*(["']).*?\1/gi, "");
  }

  rendered = rendered.replace(/\bloading\s*=\s*(["']).*?\1/gi, 'loading="lazy"');
  if (!/\bdecoding\s*=/.test(rendered)) {
    rendered = replaceTagAttribute(rendered, "decoding", "async");
  }
  return rendered;
}

function mediaPlaceholder(tag, type) {
  const label =
    getAttribute(tag, "alt") ||
    getAttribute(tag, "title") ||
    (type === "image" ? "Original image" : `Original ${type}`);
  const width = Number.parseInt(getAttribute(tag, "width"), 10);
  const height = Number.parseInt(getAttribute(tag, "height"), 10);
  const ratio =
    Number.isFinite(width) && width > 0 && Number.isFinite(height) && height > 0
      ? `${Math.min(width, 4000)} / ${Math.min(height, 4000)}`
      : type === "image"
        ? "4 / 3"
        : "16 / 9";

  return `<span class="sourceMediaPlaceholder" role="img" aria-label="${escapeHtml(
    `${label} — original ${type} placeholder`
  )}" style="aspect-ratio: ${ratio}">${escapeHtml(label)}</span>`;
}

function localizeSourceLinks(html) {
  return html.replace(/\bhref\s*=\s*(["'])(.*?)\1/gi, (attribute, quote, rawHref) => {
    const href = rawHref.replace(/&amp;/gi, "&").trim();
    if (!href || href === "#") return "";
    if (/^\s*(javascript|data|vbscript):/i.test(href)) return "";
    if (/^(mailto|tel|upi):/i.test(href)) {
      return `href=${quote}${escapeHtml(href)}${quote}`;
    }

    let destination = href;
    try {
      const url = new URL(href, `https://${sourceHost}`);
      if (url.hostname === sourceHost || url.hostname === "wazireducationsociety.org") {
        const localDocument = getLocalMediaPath(href);
        if (localDocument) {
          destination = localDocument;
        } else {
        const pathKey = normalizePathname(url.pathname);
        if (!knownSourceRoutes) {
          knownSourceRoutes = new Set([
            ...getPageRecords().map((record) => record.path),
            ...getPostRecords().map((record) => record.path),
            ...extractedCategories.map((category) => `/category/${category.path}`),
            "/about-wes",
            "/contribute/contribute",
            "/old-contribute/contribute-in-cash",
          ]);
        }
        if (knownSourceRoutes.has(pathKey)) {
          destination = `${url.pathname}${url.search}${url.hash}`;
          if (pathKey === "/about-wes") destination = "/who-we-are/";
          if (
            pathKey === "/contribute/contribute" ||
            pathKey === "/old-contribute/contribute-in-cash"
          ) {
            destination = "/contribute/";
          }
        } else {
          destination = url.href;
        }
        }
      } else if (!["http:", "https:"].includes(url.protocol)) {
        return "";
      }
    } catch {
      return attribute;
    }

    return `href=${quote}${escapeHtml(destination)}${quote}`;
  });
}

function wrapResponsiveTables(html) {
  return html.replace(
    /<figure\b[^>]*\bwp-block-table\b[^>]*>[\s\S]*?<\/figure>|<table\b[^>]*>[\s\S]*?<\/table>/gi,
    (tableOrFigure) => {
      if (/^<figure\b/i.test(tableOrFigure)) return tableOrFigure;
      const firstRow = tableOrFigure.match(/<tr\b[^>]*>([\s\S]*?)<\/tr>/i)?.[1] || "";
      const columns = (firstRow.match(/<(?:td|th)\b/gi) || []).length;
      const minWidth = Math.min(Math.max(columns, 1), 12) * 120;
      return `<div class="tableScroll" style="--table-min-width: ${minWidth}px">${tableOrFigure}</div>`;
    }
  );
}

export function renderExtractedHtml(rawHtml) {
  if (!rawHtml) return "";

  let html = rawHtml
    .replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi, "")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style\s*>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/\s+style\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/<(iframe)\b([^>]*)>[\s\S]*?<\/iframe\s*>/gi, (wholeTag) => {
      const iframeTag = wholeTag.match(/<iframe\b[^>]*>/i)?.[0] || "";
      const src = getAttribute(iframeTag, "src");
      if (!src) return mediaPlaceholder(wholeTag, "video");
      const localSrc = getLocalMediaPath(src);
      const destination = localSrc || (/^https?:\/\//i.test(src) ? src : "");
      if (!destination) return mediaPlaceholder(wholeTag, "video");
      const title = getAttribute(wholeTag, "title") || "Embedded video";
      const escapedTitle = escapeHtml(title);
      const width = Number(getAttribute(iframeTag, "width"));
      const height = Number(getAttribute(iframeTag, "height"));
      const hasDimensions =
        Number.isSafeInteger(width) &&
        Number.isSafeInteger(height) &&
        width > 0 &&
        height > 0;
      const embedStyle = hasDimensions
        ? ` style="--embed-aspect-ratio: ${width} / ${height};${height > width ? ` --embed-max-width: ${Math.min(width, 1200)}px;` : ""}"`
        : "";
      return `<div class="responsiveEmbed"${embedStyle}><iframe src="${escapeHtml(destination)}" title="${escapedTitle}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>`;
    })
    .replace(/<(video|audio)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, (wholeTag, name) => {
      const src = getAttribute(wholeTag, "src");
      const localSrc = src ? getLocalMediaPath(src) : null;
      if (!localSrc) return mediaPlaceholder(wholeTag, name);
      const title = getAttribute(wholeTag, "title") || `Embedded ${name}`;
      return name === "video"
        ? `<video src="${escapeHtml(localSrc)}" title="${escapeHtml(title)}" controls preload="metadata" playsinline></video>`
        : `<audio src="${escapeHtml(localSrc)}" controls preload="metadata"></audio>`;
    })
    .replace(/<embed\b[^>]*\/?>/gi, (tag) => {
      const src = getAttribute(tag, "src");
      const localSrc = src ? getLocalMediaPath(src) : null;
      return localSrc
        ? `<video src="${escapeHtml(localSrc)}" controls preload="metadata" playsinline></video>`
        : mediaPlaceholder(tag, "video");
    })
    .replace(/<img\b[^>]*\/?>/gi, (tag) => renderSourceImage(tag))
    .replace(/<source\b[^>]*\/?>/gi, "")
    .replace(/<(meta|base|link)\b[^>]*\/?>/gi, "")
    .replace(
      /<div\b(?=[^>]*\bclass=(["'])[^"']*\beael-counter-number(?=\s|["'])[^"']*\1)[^>]*>[\s\S]*?<\/div>/gi,
      (wholeTag) => {
        const openingTag = wholeTag.match(/^<div\b[^>]*>/i)?.[0] || "";
        const target = getAttribute(openingTag, "data-to");
        const currentNumber = wholeTag.match(/>(\s*)[\d,]+(\s*)<\/div>$/);
        if (!/^\d+$/.test(target) || !currentNumber) return wholeTag;
        return `${openingTag}${currentNumber[1]}${target}${currentNumber[2]}</div>`;
      }
    )
    .replace(/\s+on[a-z0-9_-]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/\s+(action|formaction)\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/\s+data-(?!elementor-lightbox-video\b)[a-z0-9_-]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "");

  html = localizeSourceLinks(html);
  html = html.replace(/<a\b([^>]*)target=(["'])_blank\2([^>]*)>/gi, (tag) =>
    /\brel=/i.test(tag)
      ? tag
      : tag.replace(/>$/, ' rel="noopener noreferrer">')
  );

  return wrapResponsiveTables(html);
}

export function getPostExcerpt(record, maxLength = 220) {
  const text = record.excerpt
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&hellip;/gi, "…")
    .replace(/&#0*8217;|&rsquo;/gi, "’")
    .replace(/&#0*8216;|&lsquo;/gi, "‘")
    .replace(/&#0*8220;|&ldquo;/gi, "“")
    .replace(/&#0*8221;|&rdquo;/gi, "”")
    .replace(/&#0*8212;|&mdash;/gi, "—")
    .replace(/&#0*8211;|&ndash;/gi, "–")
    .replace(/&#0*038;|&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#0*39;|&apos;/gi, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) =>
      String.fromCodePoint(Number.parseInt(code, 16))
    )
    .replace(/\s+/g, " ")
    .trim();

  return text.length > maxLength ? `${text.slice(0, maxLength).trimEnd()}…` : text;
}

export function getPostFeaturedMedia(record) {
  if (!record?.html) return null;
  const imageTag = record.html.match(/<img\b[^>]*\/?>/i)?.[0];
  if (!imageTag) return null;
  const source = getAttribute(imageTag, "src");
  if (!source) return null;
  const localSource = getLocalMediaPath(source);
  if (!localSource) return null;
  return {
    src: localSource,
    alt: getAttribute(imageTag, "alt") || record.title,
  };
}

export function formatPostDate(date) {
  const match = date.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!match) return date;
  const [, year, month, day] = match;
  return new Intl.DateTimeFormat("en", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(Number(year), Number(month) - 1, Number(day))));
}

export function getPagePath(record) {
  return record.path === "/" ? "/" : `${record.path}/`;
}
