import OriginalContentPage from "@/components/public/OriginalContentPage";
import { findPageRecord } from "@/lib/extractedContent";

export const metadata = {
  title: "Governance & Reports | Wazir Education Society",
};

export default function Page() {
  return <OriginalContentPage record={findPageRecord("/governance-reports")} />;
}
