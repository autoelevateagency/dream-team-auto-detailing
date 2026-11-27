import type { ReactElement } from "react";

import { Footer } from "@/components/layout/Footer/Footer";
import { Header } from "@/components/layout/Header/Header";
import { Booking } from "@/components/sections/Booking/Booking";
import { Hero } from "@/components/sections/Hero/Hero";
import { Pricing } from "@/components/sections/Pricing/Pricing";
import { Testimonials } from "@/components/sections/Testimonials/Testimonials";
import { Work } from "@/components/sections/Work/Work";

export default function HomePage(): ReactElement {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Pricing />
        <Work />
        <Testimonials />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
