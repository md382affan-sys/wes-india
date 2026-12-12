import { notFound, redirect } from "next/navigation";

const storyCategories = {
  teachers: "teachers",
  parents: "parents",
  volunteers: "volunteers",
};

export function generateStaticParams() {
  return Object.keys(storyCategories).map((slug) => ({ slug }));
}

export default async function Page({ params }) {
  const { slug } = await params;
  const category = storyCategories[slug];
  if (!category) notFound();
  redirect(`/category/impact-stories/impact-stories-${category}/`);
}
