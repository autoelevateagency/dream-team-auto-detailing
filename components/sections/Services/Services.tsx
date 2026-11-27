"use client";

import type { ReactElement } from "react";

import { ServiceCard } from "@/components/sections/Services/ServiceCard";
import { Wrap } from "@/components/ui/Wrap/Wrap";
import { useLanguage } from "@/context/LanguageContext";
import { SERVICE_LAYOUT } from "@/data/services";
import { NAV_IDS } from "@/lib/constants";

import "./services.css";

export const Services = (): ReactElement => {
  const { dictionary } = useLanguage();
  const { services } = dictionary;

  return (
    <section className="services" id={NAV_IDS.services}>
      <Wrap>
        <h2>{services.heading}</h2>
        <div className="svc">
          {SERVICE_LAYOUT.map(({ slot, dictionaryIndex }) => {
            const item = services.items[dictionaryIndex];

            return (
              <ServiceCard
                key={item.id}
                slot={slot}
                title={item.title}
                description={item.description}
                imageLabel={item.imageLabel}
              />
            );
          })}
        </div>
      </Wrap>
    </section>
  );
};
