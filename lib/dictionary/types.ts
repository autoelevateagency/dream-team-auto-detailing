export type Dictionary = {
  meta: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
  };
  brand: {
    name: string;
    tagline: string;
    homeAria: string;
  };
  nav: {
    menu: string;
    home: string;
    services: string;
    packages: string;
    work: string;
    contact: string;
    mainAria: string;
  };
  hero: {
    heading: string;
    headingAccent: string;
    lead: string;
    ctaBook: string;
    ctaExplore: string;
    imageLabel: string;
  };
  services: {
    heading: string;
    items: Array<{
      id: string;
      title: string;
      description: string;
      imageLabel: string;
    }>;
  };
  statement: {
    heading: string;
    lead: string;
    imageLabel: string;
  };
  pricing: {
    heading: string;
    callToBook: string;
    note: string;
    mostComplete: string;
    packages: Array<{
      id: string;
      title: string;
      featured: boolean;
      prices: Array<{ amount: string; label: string }>;
      features: string[];
    }>;
  };
  work: {
    heading: string;
    lead: string;
    gallery: Array<{ id: string; label: string }>;
  };
  booking: {
    heading: string;
    lead: string;
    callNow: string;
    imageLabel: string;
  };
  footer: {
    blurb: string;
    copyright: string;
  };
};
