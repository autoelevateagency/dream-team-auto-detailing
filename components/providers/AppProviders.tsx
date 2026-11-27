"use client";

import type { ReactElement, ReactNode } from "react";

import { LanguageProvider } from "@/context/LanguageContext";
import type { Locale } from "@/lib/dictionary";

type AppProvidersProps = {
  children: ReactNode;
  locale?: Locale;
};

export const AppProviders = ({
  children,
  locale,
}: AppProvidersProps): ReactElement => {
  return (
    <LanguageProvider initialLocale={locale}>{children}</LanguageProvider>
  );
};
