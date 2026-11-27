"use client";

import type { ReactElement } from "react";

import { GalleryItem } from "@/components/sections/Work/GalleryItem";
import { Wrap } from "@/components/ui/Wrap/Wrap";
import { useLanguage } from "@/context/LanguageContext";
import { IMAGES } from "@/data/images";
import { NAV_IDS } from "@/lib/constants";

import "./work.css";

const GALLERY_SLOTS = ["g1", "g2", "g3", "g4", "g5", "g6", "g7"] as const;

export const Work = (): ReactElement => {
  const { dictionary } = useLanguage();
  const { work } = dictionary;

  return (
    <section className="work" id={NAV_IDS.work}>
      <Wrap>
        <h2>{work.heading}</h2>
        <p className="lead">{work.lead}</p>
        <div className="gal">
          {work.gallery.map((item, index) => (
            <GalleryItem
              key={item.id}
              className={GALLERY_SLOTS[index]}
              label={item.label}
              src={IMAGES.gallery[index]}
            />
          ))}
        </div>
      </Wrap>
    </section>
  );
};
