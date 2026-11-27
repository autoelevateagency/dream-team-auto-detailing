import { SITE } from "@/lib/constants";
import type { Dictionary } from "@/lib/dictionary/types";

export const en: Dictionary = {
  meta: {
    title: `${SITE.name} | Interior & Exterior Car Detailing`,
    description:
      "Dream Team Auto Detailing: professional interior and exterior detailing, shampooing, leather care and engine bay cleaning. Call 618-570-4353.",
    ogTitle: SITE.name,
    ogDescription:
      "Professional interior and exterior detailing that brings your vehicle back to its best.",
  },
  brand: {
    name: "Dream Team",
    tagline: "Auto Detailing",
    homeAria: `${SITE.name} home`,
  },
  nav: {
    menu: "Menu",
    close: "Close",
    book: "Book now",
    home: "Home",
    packages: "Packages",
    work: "Our Work",
    contact: "Contact",
    mainAria: "Main",
  },
  hero: {
    heading: "Your vehicle.",
    headingAccent: "Our passion.",
    lead: "Professional interior and exterior detailing that brings your vehicle back to its best.",
    ctaBook: "Book your detail",
    ctaExplore: "Explore our packages",
    imageLabel: "Hero photo: real Dream Team detail",
  },
  testimonials: {
    heading: "Trusted.",
    headingAccent: "Proven.",
    lead: "Premium care, praised by drivers who expect more than a wash.",
    prevAria: "Previous testimonial",
    nextAria: "Next testimonial",
    dotsAria: "Choose a testimonial",
    dotAria: "Show testimonial",
    ratingAria: "out of 5 stars",
    items: [
      {
        id: "t1",
        quote:
          "My Stinger looked showroom-new. Every surface finished with real care.",
        name: "Marcus R.",
        detail: "Complete Interior & Exterior Detail",
        rating: 5,
      },
      {
        id: "t2",
        quote:
          "Interior came back spotless. Leather clean, carpets deep, no shortcuts.",
        name: "Aisha K.",
        detail: "Interior Detail Package",
        rating: 5,
      },
      {
        id: "t3",
        quote:
          "Foam wash, polish, perfect glass. This is premium work done right.",
        name: "Devon L.",
        detail: "Exterior Detail Package",
        rating: 5,
      },
      {
        id: "t4",
        quote:
          "On time, meticulous, and my SUV still turns heads weeks later.",
        name: "Elena V.",
        detail: "Complete Detail · SUV",
        rating: 5,
      },
    ],
  },
  pricing: {
    heading: "Packages & pricing",
    callToBook: "Call to book",
    note: "All prices are subject to change pending inspection.",
    mostComplete: "Most complete",
    packages: [
      {
        id: "interior",
        title: "Interior Detail Package",
        featured: false,
        prices: [
          { amount: "$135.99", label: "Cars" },
          { amount: "$155.99", label: "SUVs / Vans" },
        ],
        features: [
          "Upholstery Shampooed",
          "Carpets Shampooed",
          "Door Panels Cleaned",
          "Air Vents Cleaned",
          "Leather Seats Cleaned / Protected",
          "Vacuum Interior & Trunk",
          "All Glass Cleaned (Interior Only)",
          "Shine Plastic",
        ],
      },
      {
        id: "complete",
        title: "Complete Interior & Exterior Detail Package",
        featured: true,
        prices: [
          { amount: "$185.99", label: "Cars" },
          { amount: "$215.99", label: "SUVs / Vans" },
        ],
        features: [
          "Foam Wash",
          "Upholstery Shampooed",
          "Carpets Shampooed",
          "Door Panels Cleaned",
          "Air Vents Cleaned",
          "Leather Seats Cleaned",
          "Vacuum Interior & Trunk",
          "Dashboard Cleaned",
          "Remove Bugs",
          "All Glass Cleaned",
          "Clean Tires",
          "Dress Tires",
          "Clean Engine Bay",
          "Shine Plastic",
        ],
      },
      {
        id: "exterior",
        title: "Exterior Detail Package (Basic Wash)",
        featured: false,
        prices: [{ amount: "$30.00", label: "Cars / SUVs / Vans" }],
        features: [
          "Car Wash",
          "Clean Tires",
          "Dress Tires",
          "Vacuum Interior",
          "All Glass Cleaned",
        ],
      },
    ],
  },
  work: {
    heading: "Real work.",
    lead: "Photos from our Instagram, @dream_teamautodetailing.",
    gallery: [
      { id: "g1", label: "Interior finish" },
      { id: "g2", label: "Foam wash" },
      { id: "g3", label: "Wax & polish" },
      { id: "g4", label: "Paint correction" },
      { id: "g5", label: "Exterior shine" },
      { id: "g6", label: "Clean SUV" },
      { id: "g7", label: "Truck detail" },
    ],
  },
  booking: {
    heading: "Ready to give your vehicle the care it deserves?",
    lead: "Get in touch with Dream Team Auto Detailing to schedule your next detail.",
    callNow: "Call now",
    imageLabel: "Booking background photo",
  },
  footer: {
    blurb: "Professional interior and exterior vehicle detailing.",
    copyright: `© 2026 ${SITE.name}. All rights reserved.`,
  },
};
