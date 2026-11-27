"use client";

import type { ReactElement } from "react";

import { Button } from "@/components/ui/Button/Button";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder/ImagePlaceholder";
import { Wrap } from "@/components/ui/Wrap/Wrap";
import { useLanguage } from "@/context/LanguageContext";
import { IMAGES } from "@/data/images";
import { NAV_IDS, SITE } from "@/lib/constants";

import "./booking.css";

export const Booking = (): ReactElement => {
  const { dictionary } = useLanguage();
  const { booking } = dictionary;

  return (
    <section className="book dark" id={NAV_IDS.contact}>
      <ImagePlaceholder label={booking.imageLabel} src={IMAGES.booking} />

      <Wrap>
        <h2>{booking.heading}</h2>
        <p>{booking.lead}</p>
        <Button href={SITE.phoneHref} variant="solid">
          {booking.callNow}
        </Button>
        <div className="contact">
          <a href={SITE.phoneHref}>{SITE.phone}</a>
          <a href={SITE.emailHref}>{SITE.email}</a>
        </div>
      </Wrap>
    </section>
  );
};
