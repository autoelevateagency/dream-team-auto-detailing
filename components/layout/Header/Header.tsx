"use client";

import { useState, type ReactElement } from "react";

import { Wrap } from "@/components/ui/Wrap/Wrap";
import { useLanguage } from "@/context/LanguageContext";
import { NAV_ITEMS } from "@/data/nav";
import { SITE } from "@/lib/constants";

import "./header.css";

export const Header = (): ReactElement => {
  const { dictionary } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = (): void => {
    setIsOpen(false);
  };

  const toggleMenu = (): void => {
    setIsOpen((prev) => !prev);
  };

  return (
    <header>
      <Wrap className="nav">
        <a className="logo" href="#home" aria-label={dictionary.brand.homeAria}>
          <i>{SITE.shortName}</i>
          <span>
            {dictionary.brand.name}
            <small>{dictionary.brand.tagline}</small>
          </span>
        </a>
        <nav aria-label={dictionary.nav.mainAria}>
          <button
            type="button"
            className="menu"
            aria-expanded={isOpen}
            aria-controls="m"
            onClick={toggleMenu}
          >
            {dictionary.nav.menu}
          </button>
          <ul id="m" className={isOpen ? "open" : undefined}>
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a href={item.href} onClick={closeMenu}>
                  {dictionary.nav[item.labelKey]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Wrap>
    </header>
  );
};
