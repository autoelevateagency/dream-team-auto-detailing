"use client";

import type { ReactElement } from "react";

import { Wrap } from "@/components/ui/Wrap/Wrap";
import { useLanguage } from "@/context/LanguageContext";
import { NAV_ITEMS } from "@/data/nav";
import { SITE } from "@/lib/constants";

import "./footer.css";

export const Footer = (): ReactElement => {
  const { dictionary } = useLanguage();

  return (
    <footer>
      <Wrap>
        <div className="fgrid">
          <div>
            <a className="logo" href="#home" style={{ color: "#fff" }}>
              <i>{SITE.shortName}</i>
              <span>
                {dictionary.brand.name}
                <small>{dictionary.brand.tagline}</small>
              </span>
            </a>
            <p>{dictionary.footer.blurb}</p>
          </div>
          <div>
            <ul>
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a href={item.href}>{dictionary.nav[item.labelKey]}</a>
                </li>
              ))}
            </ul>
            <p>
              <a href={SITE.phoneHref}>{SITE.phone}</a>
              <br />
              <a href={SITE.emailHref}>{SITE.email}</a>
              <br />
              <a href={SITE.instagramHref} rel="noopener noreferrer" target="_blank">
                {SITE.instagram}
              </a>
            </p>
          </div>
        </div>
        <div className="copy">{dictionary.footer.copyright}</div>
      </Wrap>
    </footer>
  );
};
