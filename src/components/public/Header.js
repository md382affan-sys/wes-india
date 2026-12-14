"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";

const navigation = [
  { label: "Home", href: "/" },
  {
    label: "Who We Are",
    href: "/who-we-are/",
  },
  {
    label: "Our Programmes",
    href: "/projects/",
    children: [
      { label: "CLAS – Computer Literacy at School", href: "/clas-computer-literacy-at-school/" },
      { label: "Mentorship", href: "/mentorship/" },
      { label: "Dhanpuri Public School", href: "/dhanpuri-public-school/" },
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
      { label: "Get Involved", href: "/get-involved/" },
    ],
  },
  { label: "Governance", href: "/governance-reports/" },
  { label: "Community", href: "/community-outreach-program/" },
  { label: "Contact", href: "/contact/" },
];

export default function Header() {
  const [openMenu, setOpenMenu] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const pathname = usePathname() || "/";
  const normalizedPath = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;

  const isExactOrChildActive = (item) => {
    const itemPath = item.href.replace(/\/+$/, "");
    return (
      normalizedPath === itemPath ||
      (item.children || []).some((child) => {
        const childPath = child.href.replace(/\/+$/, "");
        return normalizedPath === childPath || normalizedPath.startsWith(`${childPath}/`);
      })
    );
  };

  const isHomeActive = normalizedPath === "/";

  return (
    <>
      <a className="skipLink" href="#content">
        Skip to content
      </a>
      <header className="siteHeader">
        <div className="container siteHeaderInner">
          <Link className="brand" href="/" aria-label="Wazir Education Society home">
            <Image
              src="/wes-logo.png"
              alt="Wazir Education Society"
              width="52"
              height="52"
              loading="eager"
              decoding="async"
            />
            <span className="brandCopy">
              <strong>WES India</strong>
              <small>Education for all</small>
            </span>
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
              <div
                className={`navItem${isExactOrChildActive(item) ? " active" : ""}${openDropdown === item.label ? " dropdownOpen" : ""}`}
                key={item.label}
              >
                <div className="navItemRow">
                  <Link
                    className={item.children ? "navParent" : undefined}
                    href={item.href}
                    aria-haspopup={item.children ? "true" : undefined}
                    onClick={() => {
                      setOpenMenu(false);
                      setOpenDropdown(null);
                    }}
                    aria-current={
                      (item.label === "Home" && isHomeActive) ||
                      (item.label !== "Home" && isExactOrChildActive(item))
                        ? "page"
                        : undefined
                    }
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <button
                      type="button"
                      className="navDropdownToggle"
                      aria-label={`Toggle ${item.label} submenu`}
                      aria-expanded={openDropdown === item.label}
                      onClick={() =>
                        setOpenDropdown((current) =>
                          current === item.label ? null : item.label
                        )
                      }
                    >
                      <span aria-hidden="true" />
                    </button>
                  )}
                </div>
                {item.children && (
                  <div className="navDropdown">
                    {item.children.map((child) => {
                      const childPath = child.href.replace(/\/+$/, "");
                      const isChildActive =
                        normalizedPath === childPath ||
                        normalizedPath.startsWith(`${childPath}/`);
                      return (
                        <Link
                          href={child.href}
                          key={`${child.label}:${child.href}`}
                          onClick={() => setOpenMenu(false)}
                          className={isChildActive ? "active" : undefined}
                          aria-current={isChildActive ? "page" : undefined}
                        >
                          {child.label}
                        </Link>
                      );
                    })}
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
