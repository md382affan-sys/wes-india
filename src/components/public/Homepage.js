"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "./Homepage.module.css";

const slides = [
  {
    title: 'About "WES"',
    description:
      "We are “Wazir Education Society”  (WES) group of like minded people committed to bring change through education. We want to create a society where quality education is not a privilege.",
    action: "Who We Are",
    href: "/who-we-are",
    image: "/images/home/hero-about.jpg",
    imageAlt: "Arif Aneek Reena With DPS Students+",
  },
  {
    title: "Let's Make A Difference",
    description:
      "“ALONE WE CAN DO SO LITTLE, TOGETHER WE CAN DO SO MUCH.”\nBecome a Volunteer today.",
    action: "Get Involved",
    href: "/contribute",
    image: "/images/home/hero-volunteer.jpg",
    imageAlt: "Arif-with-Students",
  },
  {
    title: "Our Impact",
    description:
      'Through our efforts, we’ve already reached "8 Schools" and Created "3 Labs/Centers" impacting around 500 students across eight schools and 400 students in after-school centers',
    action: "Impact Stories",
    href: "/impact",
    image: "/images/home/hero-impact.jpg",
    imageAlt: "SVC Picture - Students with arif",
  },
  {
    title: "Projects & Programmes",
    description:
      '"CLAS (Computer Literacy At School)" To make the roots stronger we focus on primary school students. We teach computers at primary schools in a fun way. "WISE- Academy" & "GPS Adopt A School (Government Primary School)". "Dhanpuri Public School" A school to provide education',
    action: "Our programme",
    href: "/wes-programme",
    image: "/images/home/hero-programmes-landscape.jpg",
    imageAlt: "Teacher teaching students at school",
  },
  {
    title: "Governance",
    description:
      "Your gateway to transparency and insight into our organizational framework and progress.",
    action: "Governance",
    href: "/governance",
    image: "/images/home/hero-governance.png",
    imageAlt: "Governance transparency illustration",
  },
];

const featureCards = [
  {
    title: "Better Education",
    alt: "Students learning together",
    src: "/images/home/image-12.png",
    description:
      "WES brings structured, practical learning opportunities to children through school and community programmes.",
  },
  {
    title: "Empowering Girls Through Education",
    alt: "Girl represented in WES education work",
    src: "/images/home/image-13.png",
    description:
      "The organisation supports equitable access so girls can learn, participate and build confident futures.",
  },
  {
    title: "Offer Free Education",
    alt: "WES educational support",
    src: "/images/home/image-14.png",
    description:
      "WES provides education-focused initiatives designed to reduce barriers for learners who need support.",
  },
];

const impactStats = [
  { value: "600+", label: "Students Covered" },
  { value: "40+", label: "Volunteers" },
  { value: "10+", label: "Schools Covered" },
];

const sdgImages = [
  {
    src: "/images/home/1XXN7YphHpQRqsnjA7Hg2xgtu2fhR_3AdBU67zw4WDaw.png",
    alt: "1XXN7YphHpQRqsnjA7Hg2xgtu2fhR_3AdBU67zw4WDaw",
    width: 87,
    height: 89,
  },
  {
    src: "/images/home/18BAG3CPz4fAtn_0XmovPSkMq_yWYnzjfJykeilDOxw8.png",
    alt: "18BAG3CPz4fAtn_0XmovPSkMq_yWYnzjfJykeilDOxw8",
    width: 96,
    height: 92,
  },
  {
    src: "/images/home/1g1w3hz47hTOfbN36-gFAsH5-wDG-vAoyAGJhpCUx4o.png",
    alt: "1g1w3hz47hTOfbN36-gFAsH5-wDG--vAoyAGJhpCUx4o",
    width: 94,
    height: 90,
  },
  {
    src: "/images/home/1Zdp0VasBR5mKWd-UV6qqscw1QaHnxM64yvw82ZYVBOc.png",
    alt: "4 Quality Education",
    width: 95,
    height: 95,
  },
  {
    src: "/images/home/1-TEYGo2V7nlbU5Y-W8OQg3RzmzseX6islZpUT-eMhmY.png",
    alt: "1-TEYGo2V7nlbU5Y-W8OQg3RzmzseX6islZpUT-eMhmY",
    width: 95,
    height: 92,
  },
  {
    src: "/images/home/1sx2mesy5kbFMoDRqh1QvU6uhB8c8efry5TiQox6LCh8.png",
    alt: "1sx2mesy5kbFMoDRqh1QvU6uhB8c8efry5TiQox6LCh8",
    width: 94,
    height: 94,
  },
  {
    src: "/images/home/1QFGSQT6saptcpWNbnuDZueisFVgGw7ek8uAD-TZqG9k.png",
    alt: "1QFGSQT6saptcpWNbnuDZueisFVgGw7ek8uAD-TZqG9k",
    width: 94,
    height: 94,
  },
  {
    src: "/images/home/10E87mMNWK0sIVPAcyGgwqvU4Bw_goP89r_d7J00J6cs.png",
    alt: "9 Industry Innovation",
    width: 92,
    height: 94,
  },
  {
    src: "/images/home/1xxa51Qr13S97_M1YtHiWlGKDKWSc3EI1QwFrhYyO6Wg.png",
    alt: "1xxa51Qr13S97_M1YtHiWlGKDKWSc3EI1QwFrhYyO6Wg",
    width: 83,
    height: 91,
  },
  {
    src: "/images/home/1pH-D_KPMGbOwr-ogGeOb5Gf8c95PnIMDEWONZ64AFE.png",
    alt: "1pH-D_KPMGbOwr--ogGeOb5Gf8c95PnIMDEWONZ64AFE",
    width: 92,
    height: 94,
  },
  {
    src: "/images/home/15WSiSNuPfH3ZqjHQ0KcfKd0tkYce0onyemdIAOT6vtM.png",
    alt: "17 Partnerships For The Goals",
    width: 92,
    height: 91,
  },
];

function ArrowIcon({ direction }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className={direction === "left" ? styles.arrowLeft : undefined}
    >
      <path
        d="M5 12h14M13 5l7 7-7 7"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Homepage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (isPaused || isHovered || isFocused || prefersReducedMotion) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [activeSlide, isFocused, isHovered, isPaused, prefersReducedMotion]);

  const moveSlide = (offset) => {
    setActiveSlide((current) => (current + offset + slides.length) % slides.length);
  };

  const handleBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsFocused(false);
    }
  };

  return (
    <main className={styles.homeMain} id="content">
      <section
        className={styles.hero}
        role="region"
        aria-roledescription="carousel"
        aria-label="Homepage highlights"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocusCapture={() => setIsFocused(true)}
        onBlurCapture={handleBlur}
      >
        <div className={styles.carousel}>
          <div className={styles.slides}>
            {slides.map((slide, index) => {
              const isActive = index === activeSlide;
              const Heading = index === 0 ? "h1" : "h2";

              return (
                <article
                  key={slide.title}
                  className={`${styles.slide} ${isActive ? styles.slideActive : ""}`}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${slides.length}`}
                  aria-hidden={!isActive}
                >
                  <div className={styles.slideMedia}>
                    <Image
                      src={slide.image}
                      alt={slide.imageAlt}
                      fill
                      sizes="100vw"
                      className={`${styles.heroImage} ${
                        index === 4 ? styles.heroImageContain : ""
                      }`}
                      priority={index === 0}
                    />
                  </div>
                  <div className={styles.slideOverlay} aria-hidden="true" />
                  <div className={styles.slideContent}>
                    <div className={styles.container}>
                      <div className={styles.slideCopy}>
                        <p className={styles.slideIndex}>
                          <span>WES India</span>
                          <span aria-hidden="true">/</span>
                          <span>
                            {String(index + 1).padStart(2, "0")} of{" "}
                            {String(slides.length).padStart(2, "0")}
                          </span>
                        </p>
                        <Heading className={styles.slideTitle}>{slide.title}</Heading>
                        <p className={styles.slideDescription}>{slide.description}</p>
                        <Link
                          className={styles.primaryAction}
                          href={slide.href}
                          tabIndex={isActive ? 0 : -1}
                          aria-label={slide.action}
                        >
                          {slide.action}
                          <ArrowIcon direction="right" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className={`${styles.container} ${styles.carouselControls}`}>
            <div className={styles.arrowControls}>
              <button
                type="button"
                className={styles.carouselArrow}
                onClick={() => moveSlide(-1)}
                aria-label="Previous slide"
              >
                <ArrowIcon direction="left" />
              </button>
              <button
                type="button"
                className={styles.carouselArrow}
                onClick={() => moveSlide(1)}
                aria-label="Next slide"
              >
                <ArrowIcon direction="right" />
              </button>
            </div>

            <div
              className={styles.slideIndicators}
              role="group"
              aria-label="Choose a slide"
            >
              {slides.map((slide, index) => (
                <button
                  key={slide.title}
                  type="button"
                  className={`${styles.slideIndicator} ${
                    index === activeSlide ? styles.slideIndicatorActive : ""
                  }`}
                  onClick={() => setActiveSlide(index)}
                  aria-label={`Go to slide ${index + 1}: ${slide.title}`}
                  aria-current={index === activeSlide ? "true" : undefined}
                />
              ))}
            </div>

            <button
              type="button"
              className={styles.pauseControl}
              onClick={() => setIsPaused((paused) => !paused)}
              aria-label={isPaused ? "Play slideshow" : "Pause slideshow"}
              aria-pressed={isPaused}
            >
              {isPaused ? (
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              ) : (
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M7 5h4v14H7zM15 5h4v14h-4z" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </section>

      <section className={styles.about} aria-labelledby="who-we-are">
        <div className={`${styles.container} ${styles.aboutGrid}`}>
          <div className={styles.aboutArtwork}>
            <div className={styles.aboutImageFrame}>
              <Image
                src="/images/home/image-12.png"
                alt="Image"
                width={512}
                height={512}
                className={styles.aboutImage}
              />
            </div>
            <span className={styles.aboutAccent} aria-hidden="true" />
          </div>
          <div className={styles.aboutCopy}>
            <p className={styles.eyebrow}>Wazir Education Society</p>
            <h2 id="who-we-are">Who We Are</h2>
            <p className={styles.bodyCopy}>
              We are a group of like minded people committed to bring change
              through education. We want to create a society where quality
              education is not a privilege. Why we committed ourselves to the
              path of education is because we are the product of good education.
              We are the lucky ones who could change our life thanks to the
              education we received. Without the right education, we wouldn’t be
              able to bring civilization any forward, rather we would be pushing
              it backwards.
            </p>
            <Link className={styles.textAction} href="/who-we-are">
              Read More
              <ArrowIcon direction="right" />
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.impact} aria-labelledby="our-impact">
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <h2 id="our-impact">Our Impact</h2>
          </div>
          <div className={styles.impactGrid}>
            {impactStats.map((stat) => (
              <article className={styles.impactStat} key={stat.label}>
                <p className={styles.statValue}>{stat.value}</p>
                <h3>{stat.label}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.difference} aria-labelledby="what-makes-us-different">
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <h2 id="what-makes-us-different">What Make Us Different From Others</h2>
          </div>
          <div className={styles.featureGrid}>
            {featureCards.map((feature) => (
              <article className={styles.featureCard} key={feature.title}>
                <div className={styles.featureImage}>
                  <Image
                    src={feature.src}
                    alt={feature.alt}
                    width={512}
                    height={512}
                    sizes="(max-width: 640px) 100px, 120px"
                  />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.sdg} aria-labelledby="sdg-heading">
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <h2 id="sdg-heading">SUSTAINABLE DEVELOPMENT GOALS</h2>
          </div>
          <div className={styles.sdgGrid}>
            {sdgImages.map((image) => (
              <div className={styles.sdgImage} key={image.src}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.contribute} aria-labelledby="contribute-heading">
        <div className={`${styles.container} ${styles.contributeInner}`}>
          <div className={styles.contributeMark}>
            <Image
              src="/images/home/Together-Hands.png"
              alt="Together Hands"
              width={96}
              height={96}
            />
          </div>
          <div className={styles.contributeCopy}>
            <h2 id="contribute-heading">
              “Alone we can do so little, together we can do so much.”
            </h2>
            <p>MAKE A DIFFERENCE TODAY</p>
          </div>
          <Link className={styles.contributeAction}           href="/contribute">
            Contribute Now
            <ArrowIcon direction="right" />
          </Link>
        </div>
      </section>
    </main>
  );
}
