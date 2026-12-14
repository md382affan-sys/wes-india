import Link from "next/link";
import Header from "./Header";
import Footer from "./Footer";
import MediaEnhancer from "./MediaEnhancer";
import {
  extractedCategories,
  formatPostDate,
  getPagePath,
  getPostRecords,
  renderExtractedHtml,
} from "@/lib/extractedContent";

export default function OriginalContentPage({
  record,
  children,
  reviewNote,
}) {
  const isArticle = record.kind === "post";
  const posts = isArticle ? getPostRecords() : [];
  const articleIndex = isArticle
    ? posts.findIndex((post) => post.id === record.id)
    : -1;
  const newerArticle = articleIndex > 0 ? posts[articleIndex - 1] : null;
  const olderArticle =
    articleIndex >= 0 && articleIndex < posts.length - 1
      ? posts[articleIndex + 1]
      : null;
  const articleCategories = isArticle
    ? extractedCategories.filter((category) =>
        category.includes.some((name) => record.categories.includes(name))
      )
    : [];
  const contentHtml = record.html ? renderExtractedHtml(record.html) : "";
  const hasOriginalHeading = /<h1(?:\s|>)/i.test(contentHtml);

  return (
    <>
      <Header />
      <main className="sourcePage" id="content">
        <MediaEnhancer />
        {(!hasOriginalHeading || isArticle) && (
          <header className="sourcePageHeader">
            <div className="container">
              {isArticle && (
                <Link className="sourceBackLink" href="/blog/">
                  Back to Blog
                </Link>
              )}
              {!hasOriginalHeading && <h1>{record.title}</h1>}
              {isArticle && record.date && (
                <time dateTime={record.date}>
                  {formatPostDate(record.date)}
                </time>
              )}
            </div>
          </header>
        )}
        <div className="container originalContent">
          {reviewNote && (
            <p className="reviewNotice" role="note">
              {reviewNote}
            </p>
          )}
          {record.html ? (
            <div dangerouslySetInnerHTML={{ __html: contentHtml }} />
          ) : (
            <p className="reviewNotice" role="note">
              Original page content is unavailable in the saved extraction
              record. Manual review is required; no replacement content has
              been invented.
            </p>
          )}
          {children}
          {isArticle && articleCategories.length > 0 && (
            <nav className="archiveCategories" aria-label="Article categories">
              {articleCategories.map((category) => (
                <Link
                  href={`/category/${category.path}/`}
                  key={category.path}
                >
                  {category.name}
                </Link>
              ))}
            </nav>
          )}
          {isArticle && (newerArticle || olderArticle) && (
            <nav className="articleNavigation" aria-label="Article navigation">
              {olderArticle ? (
                <Link href={getPagePath(olderArticle)}>
                  ← Previous article: {olderArticle.title}
                </Link>
              ) : (
                <span />
              )}
              {newerArticle && (
                <Link href={getPagePath(newerArticle)}>
                  Next article: {newerArticle.title} →
                </Link>
              )}
            </nav>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
