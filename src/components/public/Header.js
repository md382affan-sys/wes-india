"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

const navigation = [
  {
    label: "Who We Are",
    href: "/who-we-are/",
  },
  { label: "CLAS", href: "/clas-computer-literacy-at-school/" },
  { label: "Mentorship Program", href: "/mentorship/" },
  { label: "DPS", href: "/dhanpuri-public-school/" },
  {
    label: "Projects & Programmes",
    href: "/wes-programme/",
    children: [
      { label: "WES Academy", href: "/wes-academy/" },
      { label: "Computer Course at Lab", href: "/computer-course-at-lab/" },
      { label: "Computer Foundation Course", href: "/computer-foundation-course/" },
      { label: "Certified Computer Course", href: "/certified-computer-course/" },
      { label: "WES Coding Course", href: "/wes-coding-course/" },
      { label: "Focused Study Group", href: "/focused-study-group/" },
      { label: "Special Virtual Class (SVC)", href: "/svc/" },
    ],
  },
  {
    label: "Our Initiatives",
    href: "/community-outreach-program/",
    children: [
      { label: "WES Library - Gift a Book Drive", href: "/wes-library-gift-a-book-drive/" },
      { label: "Teacher Training", href: "/teacher-training-programme/" },
      { label: "Community Outreach", href: "/community-outreach-program/" },
      { label: "Government Primary School, Adopted by WES", href: "/gps-adopt-a-school/" },
    ],
  },
  {
    label: "Impact",
    href: "/impact/",
    children: [
      { label: "Our Impact", href: "/impact/" },
      { label: "Impact Stories", href: "/impact/" },
      { label: "Impact Stories: Teachers", href: "/category/impact-stories/impact-stories-teachers/" },
      { label: "Impact Stories: Parents", href: "/category/impact-stories/impact-stories-parents/" },
      { label: "Impact Stories: Volunteers", href: "/category/impact-stories/impact-stories-volunteers/" },
    ],
  },
  {
    label: "Get Involved",
    href: "/volunteer/",
    children: [
      { label: "Contribute", href: "/contribute/" },
      { label: "Volunteer", href: "/volunteer/" },
    ],
  },
  { label: "Governance", href: "/governance-reports/" },
  { label: "Community", href: "/blog/" },
];

export default function Header() {
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <>
      <a className="skipLink" href="#content">
        Skip to content
      </a>
      <header className="siteHeader">
        <div className="container siteHeaderInner">
          <Link className="brand" href="/" aria-label="Wazir Education Society home">
            <Image
              src="/media/original/wp-content/uploads/2024/07/unnamed-5-300x300.jpg"
              alt=""
              width="44"
              height="44"
              loading="eager"
              decoding="async"
            />
            <span>
              <strong>WES</strong>
              <small>India</small>
            </span>
          </Link>
          <Link className="homeButton" href="/" aria-label="Home">
            Home
          </Link>
          <button
            className="menuToggle"
            type="button"
            aria-expanded={openMenu}
            aria-controls="main-navigation"
            onClick={() => setOpenMenu((open) => !open)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span className="menuToggleLabel">{openMenu ? "Close" : "Menu"}</span>
          </button>
          <nav
            id="main-navigation"
            className={openMenu ? "mainNav isOpen" : "mainNav"}
            aria-label="Main navigation"
          >
            {navigation.map((item) => (
              <div className="navItem" key={item.label}>
                <Link
                  className={item.children ? "navParent" : undefined}
                  href={item.href}
                  aria-haspopup={item.children ? "true" : undefined}
                  onClick={() => setOpenMenu(false)}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div className="navDropdown">
                    {item.children.map((child) => (
                      <Link
                        href={child.href}
                        key={`${child.label}:${child.href}`}
                        onClick={() => setOpenMenu(false)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
          <Link className="headerCta" href="/contribute">
            Contribute
          </Link>
        </div>
      </header>
    </>
  );
}
