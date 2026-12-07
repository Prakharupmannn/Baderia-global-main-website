"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Menu,
  X,
  ChevronDown,
  GraduationCap,
  ArrowRight,
  Sparkles,
  Users,
  Landmark,
  Images,
  ShieldCheck,
  LogIn,
} from "lucide-react";

import { navigationData } from "@/lib/data/navigationData";
import MobileDrawer from "./MobileDrawer";
import "./Header.css";

/* Items that go into the rounded second-row bar (matched by title, case-insensitive) */
const SECOND_ROW_KEYS = ["placement", "campus", "gallery", "mandatory"];

const ICON_MAP = [
  { key: "placement", Icon: Users },
  { key: "campus", Icon: Landmark },
  { key: "gallery", Icon: Images },
  { key: "mandatory", Icon: ShieldCheck },
];

const getIcon = (title = "") => {
  const t = title.toLowerCase();
  const found = ICON_MAP.find((i) => t.includes(i.key));
  return found ? found.Icon : null;
};

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const headerRef = useRef(null);
  const closeTimer = useRef(null);

  // Scroll behavior
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Outside click and Escape
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
      clearTimeout(closeTimer.current);
    };
  }, []);

  // Mobile body scroll
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const openDropdown = (title) => {
    clearTimeout(closeTimer.current);
    setActiveDropdown(title);
  };

  const closeDropdown = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setActiveDropdown(null), 180);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  const hasDropdown = (item) =>
    item.megaMenu
      ? Array.isArray(item.categories) && item.categories.length > 0
      : Array.isArray(item.items) && item.items.length > 0;

  /* Split navigation into the two rows (data itself is untouched) */
  const matchesSecond = (item) =>
    SECOND_ROW_KEYS.some((k) => (item.title || "").toLowerCase().includes(k));
  const anyMatch = navigationData.some(matchesSecond);

  const topItems = [];
  const secondItems = [];
  navigationData.forEach((item, index) => {
    const second = anyMatch ? matchesSecond(item) : index >= 4;
    (second ? secondItems : topItems).push({ item, index });
  });

  const renderItem = ({ item, index }, { row, position, total }) => {
    const dropdown = hasDropdown(item);
    const isMega = item.megaMenu && Array.isArray(item.categories);
    const isOpen = activeDropdown === item.title;
    const Icon = row === 2 ? getIcon(item.title) : null;
    // keep dropdowns inside the screen: last two items of row 2 open right-aligned
    const alignRight = row === 2 && position >= total - 2 && total > 2;

    return (
      <li
        key={`${item.title || item.href || "item"}-${index}`}
        className={`bgi-nav-item ${row === 2 ? "in-pill" : ""}`}
        onMouseEnter={() => dropdown && openDropdown(item.title)}
      >
        {row === 2 && position > 0 && (
          <span className="bgi-sep" aria-hidden="true" />
        )}

        <Link
          href={item.href || "#"}
          className={`bgi-nav-link ${isOpen ? "is-open" : ""}`}
          aria-haspopup={dropdown ? "true" : undefined}
          aria-expanded={dropdown ? isOpen : undefined}
          onFocus={() => dropdown && openDropdown(item.title)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" && dropdown) {
              e.preventDefault();
              openDropdown(item.title);
            }
          }}
        >
          {Icon && <Icon className="bgi-nav-icon" size={17} />}
          {item.title}
          {dropdown && (
            <ChevronDown className={`bgi-chevron ${isOpen ? "is-open" : ""}`} />
          )}
        </Link>

        {/* MEGA MENU */}
        {isMega && (
          <div
            className={`bgi-dropdown bgi-mega-dropdown ${alignRight ? "align-right" : ""} ${
              isOpen ? "is-open" : ""
            }`}
          >
            <div className="bgi-dropdown-panel bgi-mega-panel">
              <div className="bgi-dd-head">
                <span className="bgi-dd-title">
                  <i className="bgi-dd-dot" />
                  {item.title}
                </span>
                {item.href && item.href !== "#" && (
                  <Link href={item.href} className="bgi-dd-viewall">
                    View all
                    <ArrowRight size={13} />
                  </Link>
                )}
              </div>

              <div className="bgi-mega-grid">
                {item.categories.map((category, catIndex) => (
                  <div
                    key={`${category.heading || "cat"}-${catIndex}`}
                    className="bgi-mega-category"
                  >
                    <div className="bgi-mega-heading">
                      <span>{category.heading}</span>
                    </div>
                    <div className="bgi-mega-list">
                      {category.items.map((sub, subIndex) => (
                        <Link
                          key={`${sub.href || "link"}-${catIndex}-${subIndex}`}
                          href={sub.href}
                          className="bgi-dropdown-link"
                          style={{ "--i": catIndex * 2 + subIndex }}
                        >
                          <span className="bgi-link-label">
                            <i className="bgi-bullet" />
                            {sub.name}
                          </span>
                          {sub.tag ? (
                            <span className="bgi-tag">{sub.tag}</span>
                          ) : (
                            <ArrowRight className="bgi-link-arrow" size={14} />
                          )}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="bgi-mega-footer">
                <div className="bgi-mega-footer-text">
                  <span className="bgi-spark">
                    <Sparkles size={15} />
                  </span>
                  <span>
                    Need assistance with admissions or branch selection?
                  </span>
                </div>
                <Link href="/admissions/apply" className="bgi-footer-cta">
                  Get Free Counseling
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* STANDARD DROPDOWN */}
        {!isMega && dropdown && (
          <div
            className={`bgi-dropdown ${alignRight ? "align-right" : ""} ${
              isOpen ? "is-open" : ""
            }`}
          >
            <div className="bgi-dropdown-panel">
              <div className="bgi-dd-head">
                <span className="bgi-dd-title">
                  <i className="bgi-dd-dot" />
                  {item.title}
                </span>
              </div>

              <div className="bgi-std-list">
                {item.items.map((sub, subIndex) => (
                  <Link
                    key={`${sub.href || "link"}-${subIndex}`}
                    href={sub.href}
                    className="bgi-dropdown-link"
                    style={{ "--i": subIndex }}
                  >
                    <span className="bgi-link-label">
                      <i className="bgi-bullet" />
                      <span>
                        {sub.name}
                        {sub.desc && (
                          <small className="bgi-dropdown-desc">
                            {sub.desc}
                          </small>
                        )}
                      </span>
                    </span>
                    {sub.tag ? (
                      <span className="bgi-tag">{sub.tag}</span>
                    ) : (
                      <ArrowRight className="bgi-link-arrow" size={14} />
                    )}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </li>
    );
  };

  return (
    <header
      ref={headerRef}
      className={`bgi-header ${isScrolled ? "is-scrolled" : ""}`}
      onMouseLeave={closeDropdown}
    >
      <div className="bgi-inner">
        {/* BRAND */}
        <Link href="/" className="bgi-brand">
          {/* Animated Logo */}
          <div className="bgi-logo-wrap">
            <Image
              src="/images/logo1.png"
              alt="Baderia Global Engineering College"
              width={65}
              height={65}
              priority
              className="bgi-logo"
            />
          </div>

          {/* Animated Brand Details */}
          <div className="bgi-brand-text">
            {/* First: Group Name */}
            <div className="bgi-brand-top">
              <span>BADERIA GROUP</span>
              <i />
              <span style={{ color: "#77727a" }}>Estd. 2002</span>
            </div>

            {/* Second: College Name */}
            <div className="bgi-brand-name">
              <strong>GLOBAL</strong>
              <span>ENGINEERING COLLEGE</span>
            </div>

            {/* Third: Institute and Affiliations */}
            <div className="bgi-brand-sub">
              Baderia Global Institute of Engg. &amp; Mgmt.
              <span className="bgi-brand-affiliation">
                {" "}
                - AICTE • RGPV • RDVV
              </span>
            </div>
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="bgi-nav-area">
          {/* Row 1: main items + actions */}
          <div className="bgi-row1">
            <nav aria-label="Main navigation">
              <ul className="bgi-nav">
                {topItems.map((entry, position) =>
                  renderItem(entry, {
                    row: 1,
                    position,
                    total: topItems.length,
                  }),
                )}
              </ul>
            </nav>

            <div className="bgi-spacer" />

            <div className="bgi-actions">
              {/* LOGIN BUTTON */}

              <Link href="/admissions" className="bgi-admission-btn">
                <GraduationCap size={17} className="animate-bounce" />
                Admission Open 2026
              </Link>

              <Link href="/admissions/apply" className="bgi-apply-btn">
                Apply Online
                <ArrowRight size={15} />
              </Link>

              <Link
                href="/login"
                className="bgi-login-btn"
                aria-label="Administrator Login"
                title="Administrator Login"
              >
                <LogIn size={17} />
              </Link>
            </div>
          </div>

          {/* Row 2: rounded pill bar */}
          {secondItems.length > 0 && (
            <nav aria-label="Secondary navigation" className="bgi-pillbar">
              <ul className="bgi-nav">
                {secondItems.map((entry, position) =>
                  renderItem(entry, {
                    row: 2,
                    position,
                    total: secondItems.length,
                  }),
                )}
              </ul>
            </nav>
          )}
        </div>

        {/* MOBILE ACTIONS */}
        <div className="bgi-mobile-actions">
          <Link href="/admissions/apply" className="bgi-mobile-apply">
            Apply
          </Link>

          <button
            type="button"
            className="bgi-burger"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open mobile navigation"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>

      {/* BOTTOM GOLD / MAROON ACCENT */}
      <div className="bgi-bottom-bar" />

      {/* EXISTING MOBILE DRAWER */}
      <div className="bgi-mobile-drawer">
        <MobileDrawer isOpen={mobileMenuOpen} onClose={closeMobileMenu} />
      </div>
    </header>
  );
}
