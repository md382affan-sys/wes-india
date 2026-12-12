import { notFound } from "next/navigation";
import BlogArchive, { getBlogPageParams } from "@/components/public/BlogArchive";

export function generateStaticParams() {
  return getBlogPageParams();
}

export async function generateMetadata({ params }) {
  const { page } = await params;
  return { title: `Blog - Page ${page} | Wazir Education Society` };
}

export default async function BlogPage({ params }) {
  const { page } = await params;
  const pageNumber = Number(page);
  if (!Number.isInteger(pageNumber) || pageNumber < 2) notFound();

  return <BlogArchive pageNumber={pageNumber} />;
}
