import OriginalContentPage from "@/components/public/OriginalContentPage";
import { findPageRecord } from "@/lib/extractedContent";

export default function Page() {
  return (
    <OriginalContentPage
      record={findPageRecord("/privacy")}
      reviewNote="This is the original wording saved from the WES website. Legal approval is pending; it is shown for review and must not be treated as approved current policy."
    />
  );
}
