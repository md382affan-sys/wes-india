import OriginalContentPage from "@/components/public/OriginalContentPage";
import SubmissionForm from "@/components/public/SubmissionForm";
import { findPageRecord } from "@/lib/extractedContent";

export const metadata = {
  title: "Contact Us | Wazir Education Society",
};

export default function Page() {
  return (
    <OriginalContentPage
      record={findPageRecord("/contact")}
      reviewNote="The contact details below are transcribed from the original public website and are pending verification before republishing."
    >
      <section className="sourceExtraSection">
        <h2>Send an enquiry</h2>
        <SubmissionForm endpoint="/api/contact" submitLabel="Send enquiry" />
      </section>
    </OriginalContentPage>
  );
}
