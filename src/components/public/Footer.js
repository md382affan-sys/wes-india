import Link from "next/link";

export default function Footer() {
  return (
    <footer className="siteFooter">
      <div className="container footerGrid">
        <div className="footerIdentity">
          <strong>Wazir Education Society</strong>
          <p>Quality education and opportunity for every learner.</p>
          <div className="socialLinks" aria-label="Social media">
            <a href="https://www.linkedin.com/company/wazir-education-society/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://www.facebook.com/WazirEducationSociety/" target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href="https://www.instagram.com/wazir_education_society/" target="_blank" rel="noopener noreferrer">Instagram</a>
          </div>
        </div>
        <div className="footerLinks">
          <nav aria-label="Organisation links">
            <strong>Organisation</strong>
            <Link href="/who-we-are">Who We Are</Link>
            <Link href="/governance-reports">Governance & Reports</Link>
            <Link href="/impact">Our Impact</Link>
            <Link href="/contact">Contact Us</Link>
            <Link href="/community-outreach-program">Community</Link>
          </nav>
          <nav aria-label="Projects and programmes links">
            <strong>Projects &amp; Programmes</strong>
            <Link href="/clas-computer-literacy-at-school">CLAS – Computer Literacy at School</Link>
            <Link href="/mentorship">Mentorship</Link>
            <Link href="/dhanpuri-public-school">Dhanpuri Public School</Link>
            <Link href="/wes-academy">WES Academy</Link>
            <Link href="/projects">All programmes</Link>
          </nav>
          <nav aria-label="Get involved links">
            <strong>Get involved</strong>
            <Link href="/contribute">Contribute</Link>
            <Link href="/volunteer">Volunteer</Link>
            <Link href="/work-at-wes-policy">Work at WES</Link>
          </nav>
          <nav aria-label="Policy links">
            <strong>Policies</strong>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/refund-policy">Refund Policy</Link>
            <Link href="/cancellation-policy">Cancellation Policy</Link>
          </nav>
          <nav aria-label="Resource links">
            <strong>Resources</strong>
            <a href="https://portal.wazireducationsociety.org/" target="_blank" rel="noopener noreferrer">Portal</a>
            <a href="https://drive.google.com/drive/folders/1ZHozTXzklUl-Ixn_ZvLYxQwhvjUhFQjG?usp=sharing" target="_blank" rel="noopener noreferrer">Policies</a>
            <a href="https://script.google.com/a/macros/wazireducationsociety.org/s/AKfycbzF96X2SrkocY8pSWwVnYhWsw4uvzjV0hWYe7vkiZ9smNAYsBIIjDBpRhiLtzactazd/exec" target="_blank" rel="noopener noreferrer">Study Material</a>
          </nav>
        </div>
      </div>
      <div className="container footerBottom">© Wazir Education Society</div>
    </footer>
  );
}
