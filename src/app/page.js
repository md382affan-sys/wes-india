import Header from "@/components/public/Header";
import Footer from "@/components/public/Footer";
import Homepage from "@/components/public/Homepage";

export const metadata = {
  title: "Wazir Education Society | WES India",
  description:
    "We are “Wazir Education Society” (WES) group of like minded people committed to bring change through education. We want to create a society where quality education is not a privilege.",
};

export default function Home() {
  return (
    <>
      <Header />
      <Homepage />
      <Footer />
    </>
  );
}
