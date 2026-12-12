import OriginalContentPage from "@/components/public/OriginalContentPage";
import { findPageRecord } from "@/lib/extractedContent";

export default function Page() {
  return (
    <OriginalContentPage
      record={findPageRecord("/contribute")}
      reviewNote="The payment details on this page are from the original public website and require verification before any transaction is made."
    />
  );
}
