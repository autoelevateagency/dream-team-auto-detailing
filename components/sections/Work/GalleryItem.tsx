"use client";

import type { ReactElement } from "react";

import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder/ImagePlaceholder";
import { useReveal } from "@/hooks/useReveal";

type GalleryItemProps = {
  className: string;
  label: string;
};

export const GalleryItem = ({
  className,
  label,
}: GalleryItemProps): ReactElement => {
  const ref = useReveal<HTMLDivElement>();

  return (
    <div ref={ref} className={`rv ${className}`.trim()}>
      <ImagePlaceholder label={label} />
    </div>
  );
};
