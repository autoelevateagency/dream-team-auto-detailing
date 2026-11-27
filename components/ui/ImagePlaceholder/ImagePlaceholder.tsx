import type { ReactElement } from "react";

import "./image-placeholder.css";

type ImagePlaceholderProps = {
  label: string;
  className?: string;
};

export const ImagePlaceholder = ({
  label,
  className = "",
}: ImagePlaceholderProps): ReactElement => {
  return (
    <div className={`ph ${className}`.trim()} role="img" aria-label={label}>
      <span>{label}</span>
    </div>
  );
};
