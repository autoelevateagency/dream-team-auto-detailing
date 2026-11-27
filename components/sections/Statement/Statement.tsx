"use client";

import type { ReactElement } from "react";

import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder/ImagePlaceholder";
import { Wrap } from "@/components/ui/Wrap/Wrap";
import { useLanguage } from "@/context/LanguageContext";
import { useReveal } from "@/hooks/useReveal";

import "./statement.css";

export const Statement = (): ReactElement => {
  const { dictionary } = useLanguage();
  const { statement } = dictionary;
  const imageRef = useReveal<HTMLDivElement>();

  return (
    <section className="statement">
      <Wrap className="grid">
        <div>
          <h2>{statement.heading}</h2>
          <p>{statement.lead}</p>
        </div>
        <div ref={imageRef} className="rv">
          <ImagePlaceholder label={statement.imageLabel} />
        </div>
      </Wrap>
    </section>
  );
};
