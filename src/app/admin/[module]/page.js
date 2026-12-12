import AdminLayout from "@/components/admin/AdminLayout";
const titles = { homepage: "Homepage management", pages: "Page management", projects: "Projects management", programmes: "Programmes management", news: "News management", gallery: "Image gallery", enquiries: "Contact enquiries", volunteers: "Volunteer registrations", media: "Media management", settings: "Admin settings" };
export default function Page({ params }) {
  const title = titles[params.module] || "Administration";
  return <AdminLayout><h1>{title}</h1><p>CRUD interface placeholder. Protected APIs and MongoDB models are prepared for future integration.</p></AdminLayout>;
}
