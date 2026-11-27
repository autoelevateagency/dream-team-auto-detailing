"use client";

import type { ReactElement } from "react";

import { Button } from "@/components/ui/Button/Button";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder/ImagePlaceholder";
import { Wrap } from "@/components/ui/Wrap/Wrap";
import { useLanguage } from "@/context/LanguageContext";
import { IMAGES } from "@/data/images";
import { NAV_IDS } from "@/lib/constants";

import "./hero.css";

export const Hero = (): ReactElement => {
  const { dictionary } = useLanguage();
  const { hero } = dictionary;

  return (
    <section className="hero dark" id={NAV_IDS.home}>
      <ImagePlaceholder
        label={hero.imageLabel}
        src={IMAGES.hero}
        priority
      />

      <Wrap>
        <h1>
          {hero.heading} <em>{hero.headingAccent}</em>
        </h1>
        <p>{hero.lead}</p>
        <div className="cta">
          <Button href={`#${NAV_IDS.contact}`} variant="solid">
            {hero.ctaBook}
          </Button>
          <Button href={`#${NAV_IDS.packages}`} variant="line">
            {hero.ctaExplore}
          </Button>
        </div>
      </Wrap>
    </section>
  );
};
