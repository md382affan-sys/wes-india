import OriginalContentPage from "@/components/public/OriginalContentPage";
import { findPageRecord } from "@/lib/extractedContent";

export const metadata = {
  title: "Who We Are | Wazir Education Society",
  description: "About Wazir Education Society, its purpose, management and board.",
};

export default function Page() {
  return <OriginalContentPage record={findPageRecord("/who-we-are")} />;
}
