import Header from "./Header";
import Footer from "./Footer";

export default function ContentPlaceholder({ eyebrow, title, description, items = [] }) {
  return (
    <>
      <Header />
      <main className="section" id="content">
        <div className="container sectionIntro">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        {items.length > 0 && (
          <div className="container linkGrid">
            {items.map((item) => (
              <a href={item.href} key={item.href}>
                <strong>{item.title}</strong>
                <span>{item.description}</span>
              </a>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
