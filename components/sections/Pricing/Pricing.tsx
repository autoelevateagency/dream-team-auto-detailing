"use client";

import type { ReactElement } from "react";

import { Button } from "@/components/ui/Button/Button";
import { Wrap } from "@/components/ui/Wrap/Wrap";
import { useLanguage } from "@/context/LanguageContext";
import { NAV_IDS, SITE } from "@/lib/constants";

import "./pricing.css";

export const Pricing = (): ReactElement => {
  const { dictionary } = useLanguage();
  const { pricing } = dictionary;

  return (
    <section className="pricing" id={NAV_IDS.packages}>
      <Wrap>
        <h2>{pricing.heading}</h2>
        <div className="pricing-list">
          {pricing.packages.map((pkg) => (
            <div
              key={pkg.id}
              className={pkg.featured ? "pk hero-pk" : "pk"}
            >
              <div>
                {pkg.featured ? (
                  <span className="tag label">{pricing.mostComplete}</span>
                ) : null}
                <h3>{pkg.title}</h3>
                <div className="prices">
                  {pkg.prices.map((price) => (
                    <div className="price" key={`${pkg.id}-${price.label}`}>
                      <b>{price.amount}</b>
                      <span>{price.label}</span>
                    </div>
                  ))}
                </div>
                <Button href={SITE.phoneHref} variant="solid">
                  {pricing.callToBook}
                </Button>
              </div>
              <ul>
                {pkg.features.map((feature) => (
                  <li key={`${pkg.id}-${feature}`}>{feature}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="note">{pricing.note}</p>
      </Wrap>
    </section>
  );
};
