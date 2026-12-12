import Link from "next/link";
import Header from "./Header";
import Footer from "./Footer";

export default function PageTemplate({
  eyebrow,
  title,
  description,
  children,
  items = [],
  actions = [],
}) {
  return (
    <>
      <Header />
      <main id="content">
        <section className="pageHero">
          <div className="container pageHeroInner">
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h1>{title}</h1>
            {description && <p className="pageLead">{description}</p>}
            {actions.length > 0 && (
              <div className="actions">
                {actions.map((action) =>
                  action.external ? (
                    <a
                      className={action.secondary ? "buttonSecondary" : "buttonPrimary"}
                      href={action.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      key={action.href}
                    >
                      {action.label}
                    </a>
                  ) : (
                    <Link
                      className={action.secondary ? "buttonSecondary" : "buttonPrimary"}
                      href={action.href}
                      key={action.href}
                    >
                      {action.label}
                    </Link>
                  )
                )}
              </div>
            )}
          </div>
        </section>
        {children}
        {items.length > 0 && (
          <section className="section">
            <div className="container linkGrid">
              {items.map((item) =>
                item.external ? (
                  <a href={item.href} target="_blank" rel="noopener noreferrer" key={item.href}>
                    <strong>{item.title}</strong>
                    <span>{item.description}</span>
                  </a>
                ) : (
                  <Link href={item.href} key={item.href}>
                    <strong>{item.title}</strong>
                    <span>{item.description}</span>
                  </Link>
                )
              )}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
