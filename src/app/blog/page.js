import BlogArchive from "@/components/public/BlogArchive";
import { findPageRecord } from "@/lib/extractedContent";

export const metadata = {
  title: "Blog | Wazir Education Society",
  description: "Original WES Foundation news, learning stories and community updates.",
};

export default function Page() {
  return (
    <BlogArchive
      pageRecord={findPageRecord("/blog")}
      pageNumber={1}
      showOriginal
    />
  );
}
