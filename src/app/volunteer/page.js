import OriginalContentPage from "@/components/public/OriginalContentPage";
import SubmissionForm from "@/components/public/SubmissionForm";
import { findPageRecord } from "@/lib/extractedContent";

export default function Page() {
  return (
    <OriginalContentPage record={findPageRecord("/volunteer")}>
      <section className="sourceExtraSection">
        <h2>Volunteer registration</h2>
        <SubmissionForm
          endpoint="/api/volunteer"
          submitLabel="Submit registration"
        />
      </section>
    </OriginalContentPage>
  );
}
