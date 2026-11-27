"use client";

import type { ReactElement } from "react";

import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder/ImagePlaceholder";
import { useReveal } from "@/hooks/useReveal";
import type { ServiceSlot } from "@/data/services";

type ServiceCardProps = {
  slot: ServiceSlot;
  title: string;
  description: string;
  imageLabel: string;
};

export const ServiceCard = ({
  slot,
  title,
  description,
  imageLabel,
}: ServiceCardProps): ReactElement => {
  const ref = useReveal<HTMLElement>();

  return (
    <article ref={ref} className={`${slot} rv`}>
      <ImagePlaceholder label={imageLabel} />
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
};
