import Link from "next/link";
import Image from "next/image";
import OriginalContentPage from "./OriginalContentPage";
import Header from "./Header";
import Footer from "./Footer";
import {
  extractedCategories,
  getCategoryPostRecords,
  formatPostDate,
  getPagePath,
  getPostExcerpt,
  getPostFeaturedMedia,
  getPostRecords,
} from "@/lib/extractedContent";

const pageSize = 12;

export function getBlogPageCount() {
  return Math.ceil(getPostRecords().length / pageSize);
}

export function getBlogPageParams() {
  return Array.from({ length: Math.max(0, getBlogPageCount() - 1) }, (_, index) => ({
    page: String(index + 2),
  }));
}

export function getCategoryArchiveParams() {
  return extractedCategories.flatMap((category) => {
    const pageCount = Math.ceil(getCategoryPostRecords(category).length / pageSize);
    return [
      { slug: category.path.split("/") },
      ...Array.from({ length: Math.max(0, pageCount - 1) }, (_, index) => ({
        slug: [...category.path.split("/"), "page", String(index + 2)],
      })),
    ];
  });
}

function ArchiveLayout({ pageRecord, category, children }) {
  if (pageRecord) {
    return <OriginalContentPage record={pageRecord}>{children}</OriginalContentPage>;
  }

  return (
    <>
      <Header />
      <main className="sourcePage" id="content">
        <header className="sourcePageHeader">
          <div className="container">
            <h1>{category.name}</h1>
          </div>
        </header>
        <div className="container originalContent">{children}</div>
      </main>
      <Footer />
    </>
  );
}

export default function BlogArchive({
  pageRecord,
  category,
  pageNumber = 1,
  showOriginal = false,
}) {
  const posts = category ? getCategoryPostRecords(category) : getPostRecords();
  const pageCount = Math.ceil(posts.length / pageSize);
  const currentPage = Math.min(Math.max(1, pageNumber), pageCount);
  const pagePosts = posts.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const rootPath = category ? `/category/${category.path}/` : "/blog/";
  const paginatedPath = category
    ? (number) => `/category/${category.path}/page/${number}/`
    : (number) => `/blog/page/${number}/`;

  return (
    <ArchiveLayout
      pageRecord={showOriginal ? pageRecord : null}
      category={category || { name: pageRecord?.title || "Blog" }}
    >
      <section className="section blogArchive" aria-labelledby="latest-articles">
        <div className="archiveHeading">
          {category && <p className="eyebrow">Community</p>}
          <h2 id="latest-articles">
            {category ? category.name : showOriginal ? "Latest articles" : "Blog"}
          </h2>
        </div>
        <nav className="archiveCategories" aria-label="Browse article categories">
          {extractedCategories.map((item) => (
            <Link href={`/category/${item.path}/`} key={item.path}>
              {item.name}
            </Link>
          ))}
        </nav>
        <div className="articleGrid">
          {pagePosts.map((post) => (
            <article className="articleCard" key={post.id}>
              {getPostFeaturedMedia(post) && (
                <Link className="articleMedia" href={getPagePath(post)} tabIndex={-1}>
                  <Image
                    src={getPostFeaturedMedia(post).src}
                    alt={getPostFeaturedMedia(post).alt}
                    loading="lazy"
                    decoding="async"
                    fill
                    sizes="(max-width: 520px) 100vw, (max-width: 820px) 50vw, 33vw"
                  />
                </Link>
              )}
              <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              <h3>
                <Link href={getPagePath(post)}>{post.title}</Link>
              </h3>
              {getPostExcerpt(post) && <p>{getPostExcerpt(post)}</p>}
              <Link className="articleReadMore" href={getPagePath(post)}>
                Read more
              </Link>
            </article>
          ))}
        </div>
        <nav className="pagination" aria-label="Blog pages">
          {currentPage > 1 && (
            <Link href={currentPage === 2 ? rootPath : paginatedPath(currentPage - 1)}>
              Previous
            </Link>
          )}
          <span>
            Page {currentPage} of {pageCount}
          </span>
          {currentPage < pageCount && (
            <Link href={paginatedPath(currentPage + 1)}>Next</Link>
          )}
        </nav>
      </section>
    </ArchiveLayout>
  );
}
