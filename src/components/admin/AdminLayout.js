import Link from "next/link";

const links = [
  ["Dashboard", "/admin"], ["Homepage", "/admin/homepage"], ["Pages", "/admin/pages"],
  ["Projects", "/admin/projects"], ["Programmes", "/admin/programmes"], ["News", "/admin/news"],
  ["Gallery", "/admin/gallery"], ["Enquiries", "/admin/enquiries"], ["Volunteers", "/admin/volunteers"],
  ["Media", "/admin/media"], ["Settings", "/admin/settings"],
];

export default function AdminLayout({ children }) {
  return (
    <div className="adminShell">
      <aside className="adminSidebar">
        <Link className="adminBrand" href="/admin">WES India Admin</Link>
        <nav>{links.map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}</nav>
      </aside>
      <main className="adminMain">{children}</main>
    </div>
  );
}
