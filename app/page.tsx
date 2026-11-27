import type { ReactElement } from "react";

import { Footer } from "@/components/layout/Footer/Footer";
import { Header } from "@/components/layout/Header/Header";
import { Booking } from "@/components/sections/Booking/Booking";
import { Hero } from "@/components/sections/Hero/Hero";
import { Pricing } from "@/components/sections/Pricing/Pricing";
import { Services } from "@/components/sections/Services/Services";
import { Statement } from "@/components/sections/Statement/Statement";
import { Work } from "@/components/sections/Work/Work";

export default function HomePage(): ReactElement {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Statement />
        <Pricing />
        <Work />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
