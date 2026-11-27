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
    home: "Home",
    services: "Services",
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
    ctaExplore: "Explore our services",
    imageLabel: "Hero photo: real Dream Team detail",
  },
  services: {
    heading: "Every detail matters.",
    items: [
      {
        id: "interior",
        title: "Interior Detailing",
        description: "Every surface inside, cleaned and finished.",
        imageLabel: "Interior detailing photo",
      },
      {
        id: "shampoo",
        title: "Upholstery & Carpet Shampooing",
        description: "Deep-cleaned fabric and floors.",
        imageLabel: "Shampooing photo",
      },
      {
        id: "leather",
        title: "Leather Seat Cleaning & Protection",
        description: "Cleaned and protected.",
        imageLabel: "Leather photo",
      },
      {
        id: "exterior",
        title: "Exterior Basic Wash",
        description: "A clean finish, wheels to glass.",
        imageLabel: "Exterior wash photo",
      },
      {
        id: "complete",
        title: "Complete Interior & Exterior Detailing",
        description: "The full treatment, inside and out.",
        imageLabel: "Full detail photo",
      },
      {
        id: "engine",
        title: "Engine Bay Cleaning",
        description: "Under the hood, cleaned up.",
        imageLabel: "Engine bay photo",
      },
    ],
  },
  statement: {
    heading: "We don't just clean. We care about every detail.",
    lead: "Real work on everyday vehicles, done with care.",
    imageLabel: "Vehicle photo",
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
      { id: "g1", label: "Interior" },
      { id: "g2", label: "Dirty carpet (before)" },
      { id: "g3", label: "Cleaned carpet (after)" },
      { id: "g4", label: "Upholstery cleaning" },
      { id: "g5", label: "Exterior finish" },
      { id: "g6", label: "Leather seats" },
      { id: "g7", label: "Engine bay" },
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
