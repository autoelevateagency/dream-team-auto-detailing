import type { ReactElement } from "react";

import "./image-placeholder.css";

type ImagePlaceholderProps = {
  label: string;
  src?: string;
  className?: string;
  priority?: boolean;
};

export const ImagePlaceholder = ({
  label,
  src,
  className = "",
  priority = false,
}: ImagePlaceholderProps): ReactElement => {
  if (src) {
    return (
      <div className={`ph ${className}`.trim()}>
        <img
          src={src}
          alt={label}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
        />
      </div>
    );
  }

  return (
    <div className={`ph ${className}`.trim()} role="img" aria-label={label}>
      <span>{label}</span>
    </div>
  );
};
