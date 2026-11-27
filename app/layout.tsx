import type { Metadata } from "next";
import type { ReactElement, ReactNode } from "react";

import { AppProviders } from "@/components/providers/AppProviders";
import { getDictionary } from "@/lib/dictionary";

import "./globals.css";

const dictionary = getDictionary("EN");

export const metadata: Metadata = {
  title: dictionary.meta.title,
  description: dictionary.meta.description,
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png" }],
  },
  openGraph: {
    title: dictionary.meta.ogTitle,
    description: dictionary.meta.ogDescription,
  },
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({
  children,
}: RootLayoutProps): ReactElement {
  return (
    <html lang="en">
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
