import { Suspense } from "react";
import { notFound } from "next/navigation";
import OriginalContentPage from "@/components/public/OriginalContentPage";
import Header from "@/components/public/Header";
import Footer from "@/components/public/Footer";
import {
  findPageRecord,
  findPostRecord,
  getContentRouteParams,
} from "@/lib/extractedContent";

export function generateStaticParams() {
  return getContentRouteParams();
}

export async function generateMetadata({ params }) {
  const resolved = await params;
  const pathname = `/${resolved.slug.join("/")}`;
  const record = findPageRecord(pathname) || findPostRecord(pathname);
  if (!record) return {};
  return {
    title: `${record.title} | Wazir Education Society`,
  };
}

export default function CatchAllPage({ params }) {
  return (
    <Suspense
      fallback={
        <>
          <Header />
          <main className="sourcePage" id="content">
            <div className="container originalContent">
              <p className="pageLoading" role="status">
                Loading page...
              </p>
            </div>
          </main>
          <Footer />
        </>
      }
    >
      <CatchAllPageContent params={params} />
    </Suspense>
  );
}

async function CatchAllPageContent({ params }) {
  const resolved = await params;
  const pathname = `/${resolved.slug.join("/")}`;
  const record = findPageRecord(pathname) || findPostRecord(pathname);
  if (!record) notFound();

  return (
    <OriginalContentPage
      record={record}
      reviewNote={
        ["privacy", "terms", "refund-policy", "cancellation-policy", "work-at-wes-policy", "privacy-policy-for-dps-app-portal"].includes(
          resolved.slug.join("/")
        )
          ? "This is the original wording saved from the WES website. The policy requires manual approval before it is treated as current."
          : undefined
      }
    />
  );
}
