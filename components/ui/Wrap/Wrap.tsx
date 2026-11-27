import type { ReactElement, ReactNode } from "react";

import "./wrap.css";

type WrapProps = {
  children: ReactNode;
  className?: string;
};

export const Wrap = ({ children, className = "" }: WrapProps): ReactElement => {
  return <div className={`wrap ${className}`.trim()}>{children}</div>;
};
