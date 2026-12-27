"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { prefixPath } from "@/lib/prefix";

const direct = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Solutions", href: "/solutions" },
  { label: "Pricing", href: "/pricing" },
  { label: "Download", href: "/download" },
];

const resources = [
  { label: "Workshops", href: "/workshops", note: "Hands-on AI learning" },
  { label: "Lux TV", href: "/lux-tv", note: "Shows, demos & founder media" },
  { label: "Lux AI Kids", href: "/lux-ai-kids", note: "Creative AI learning for kids" },
  { label: "Blog", href: "/blog", note: "Build notes & intelligence" },
  { label: "Community", href: "/community", note: "Learn and build together" },
  { label: "Books", href: "/books", note: "Guides and field notes" },
];

const company = [
  { label: "Founders", href: "/founders", note: "Asa + Torrey" },
  { label: "Lux Foundation", href: "/foundation", note: "Access, education & opportunity" },
  { label: "Partners", href: "/partners", note: "Build with Lux Automaton" },
  { label: "Ask LANA", href: "/ask-lana", note: "Meet the intelligence layer" },
  { label: "Contact", href: "/contact", note: "Talk with the team" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<"resources" | "company" | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const resourcesRef = useRef<HTMLButtonElement>(null);
  const companyRef = useRef<HTMLButtonElement>(null);

  function closeNavigation() {
    setExpanded(null);
    setOpen(false);
  }

  function toggleSection(section: "resources" | "company") {
    setExpanded((current) => current === section ? null : section);
  }

  useEffect(() => {
    setOpen(false);
    setExpanded(null);
  }, [pathname]);

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 1120px)");
    function resetOnResize() {
      setOpen(false);
      setExpanded(null);
    }
    mobile.addEventListener("change", resetOnResize);
    return () => mobile.removeEventListener("change", resetOnResize);
  }, []);

  useEffect(() => {
    if (!open && !expanded) return;
    function outside(event: PointerEvent) {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        setExpanded(null);
        setOpen(false);
      }
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (expanded) {
        event.preventDefault();
        setExpanded(null);
        (expanded === "resources" ? resourcesRef : companyRef).current?.focus();
      } else if (open) {
        event.preventDefault();
        setOpen(false);
        mobileToggleRef.current?.focus();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open, expanded]);

  const active = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="lux26-nav" ref={headerRef}>
      <div className="lux26-nav-inner">
        <Link className="lux26-brand" href="/" aria-label="Lux Automaton home" onClick={closeNavigation}>
          <Image
            src={prefixPath("/images/logo-horizontal.png")}
            alt="Lux Automaton — Automate, Innovate, Accelerate"
            width={500}
            height={132}
            priority
          />
        </Link>

        <nav id="lux26-main-navigation" className="lux26-nav-links" data-open={open ? "true" : "false"} aria-label="Main navigation">
          {direct.map((item) => (
            <Link key={item.href} href={item.href} onClick={closeNavigation} data-active={active(item.href) ? "true" : "false"}>
              {item.label}
            </Link>
          ))}

          <div className="lux26-drop">
            <button
              type="button"
              ref={resourcesRef}
              aria-expanded={expanded === "resources"}
              aria-controls="lux26-resources-panel"
              onClick={() => toggleSection("resources")}
              data-active={resources.some((item) => active(item.href)) ? "true" : "false"}
            >
              Resources <ChevronDown size={14} strokeWidth={2} />
            </button>
            <div id="lux26-resources-panel" className="lux26-drop-panel" hidden={expanded !== "resources"}>
              {resources.map((item) => (
                <Link key={item.href} href={item.href} onClick={closeNavigation}>
                  <strong>{item.label}</strong>
                  <span>{item.note}</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="lux26-drop">
            <button
              type="button"
              ref={companyRef}
              aria-expanded={expanded === "company"}
              aria-controls="lux26-company-panel"
              onClick={() => toggleSection("company")}
              data-active={company.some((item) => active(item.href)) ? "true" : "false"}
            >
              Company <ChevronDown size={14} strokeWidth={2} />
            </button>
            <div id="lux26-company-panel" className="lux26-drop-panel lux26-drop-panel-right" hidden={expanded !== "company"}>
              {company.map((item) => (
                <Link key={item.href} href={item.href} onClick={closeNavigation}>
                  <strong>{item.label}</strong>
                  <span>{item.note}</span>
                </Link>
              ))}
            </div>
          </div>
        </nav>

        <div className="lux26-nav-actions">
          <Link className="lux26-search" href="/library" aria-label="Search Lux Automaton" onClick={closeNavigation}>
            <Search size={20} />
          </Link>
          <Link className="lux26-get-started" href="/start-here" onClick={closeNavigation}>Get Started <span>→</span></Link>
          <button
            className="lux26-mobile-toggle"
            type="button"
            aria-label="Toggle navigation"
            ref={mobileToggleRef}
            aria-expanded={open}
            aria-controls="lux26-main-navigation"
            onClick={() => {
              setExpanded(null);
              setOpen((value) => !value);
            }}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}
