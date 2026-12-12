import { notFound } from "next/navigation";
import BlogArchive, { getCategoryArchiveParams } from "@/components/public/BlogArchive";
import {
  findCategoryRecord,
  getCategoryPostRecords,
} from "@/lib/extractedContent";

export function generateStaticParams() {
  return getCategoryArchiveParams();
}

export async function generateMetadata({ params }) {
  const resolved = await params;
  const slug = resolved.slug;
  const isPaginated = slug.length > 2 && slug.at(-2) === "page";
  const category = findCategoryRecord(isPaginated ? slug.slice(0, -2) : slug);
  if (!category) return {};
  return { title: `${category.name} | Wazir Education Society` };
}

export default async function CategoryArchivePage({ params }) {
  const resolved = await params;
  const { slug } = resolved;
  const isPaginated = slug.length > 2 && slug.at(-2) === "page";
  const categorySlug = isPaginated ? slug.slice(0, -2) : slug;
  const category = findCategoryRecord(categorySlug);
  if (!category) notFound();

  const pageNumber = isPaginated ? Number(slug.at(-1)) : 1;
  const pageCount = Math.ceil(getCategoryPostRecords(category).length / 12);
  if (!Number.isInteger(pageNumber) || pageNumber < 1 || pageNumber > pageCount) {
    notFound();
  }

  return <BlogArchive category={category} pageNumber={pageNumber} />;
}
