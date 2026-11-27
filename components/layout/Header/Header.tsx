"use client";

import { useEffect, useRef, useState, type ReactElement } from "react";

import { useLanguage } from "@/context/LanguageContext";
import { NAV_ITEMS } from "@/data/nav";
import { NAV_IDS, SITE } from "@/lib/constants";

import "./header.css";

export const Header = (): ReactElement => {
  const { dictionary } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const onScroll = (): void => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY.current;

      setIsScrolled(currentY > 24);

      if (isOpen || currentY < 48) {
        setIsHidden(false);
      } else if (delta > 6) {
        setIsHidden(true);
      } else if (delta < -6) {
        setIsHidden(false);
      }

      lastScrollY.current = currentY;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, [isOpen]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const closeMenu = (): void => {
    setIsOpen(false);
  };

  const toggleMenu = (): void => {
    setIsOpen((prev) => !prev);
  };

  return (
    <header
      className={[
        "site-header",
        isScrolled ? "is-scrolled" : "",
        isHidden ? "is-hidden" : "",
        isOpen ? "is-open" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="site-header__bar">
        <a
          className="site-logo"
          href={`#${NAV_IDS.home}`}
          aria-label={dictionary.brand.homeAria}
          onClick={closeMenu}
        >
          <span className="site-logo__mark" aria-hidden="true">
            <span className="site-logo__mark-text">{SITE.shortName}</span>
          </span>
          <span className="site-logo__copy">
            <span className="site-logo__name">{dictionary.brand.name}</span>
            <span className="site-logo__tag">{dictionary.brand.tagline}</span>
          </span>
        </a>

        <nav className="site-nav" aria-label={dictionary.nav.mainAria}>
          <ul id="site-nav-list" className={isOpen ? "is-open" : undefined}>
            {NAV_ITEMS.map((item, index) => (
              <li key={item.id}>
                <a href={item.href} onClick={closeMenu}>
                  <span className="site-nav__index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="site-nav__label">
                    {dictionary.nav[item.labelKey]}
                  </span>
                </a>
              </li>
            ))}
            <li className="site-nav__mobile-cta">
              <a
                className="site-nav__cta"
                href={SITE.phoneHref}
                onClick={closeMenu}
              >
                {dictionary.nav.book}
              </a>
            </li>
          </ul>
        </nav>

        <div className="site-header__actions">
          <a className="site-nav__cta site-nav__cta--desktop" href={SITE.phoneHref}>
            {dictionary.nav.book}
          </a>
          <button
            type="button"
            className="site-menu-toggle"
            aria-expanded={isOpen}
            aria-controls="site-nav-list"
            aria-label={isOpen ? dictionary.nav.close : dictionary.nav.menu}
            onClick={toggleMenu}
          >
            <span className="site-menu-toggle__lines" aria-hidden="true">
              <span />
              <span />
            </span>
            <span className="site-menu-toggle__text">
              {isOpen ? dictionary.nav.close : dictionary.nav.menu}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
