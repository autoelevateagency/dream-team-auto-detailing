import { SITE } from "@/lib/constants";
import type { Dictionary } from "@/lib/dictionary/types";

export const ur: Dictionary = {
  meta: {
    title: `${SITE.name} | اندرونی اور بیرونی کار ڈیٹیلنگ`,
    description:
      "ڈریم ٹیم آٹو ڈیٹیلنگ: پیشہ ورانہ اندرونی اور بیرونی ڈیٹیلنگ، شیمپو، چمڑے کی دیکھ بھال اور انجن بے کی صفائی۔ کال کریں 618-570-4353۔",
    ogTitle: SITE.name,
    ogDescription:
      "پیشہ ورانہ اندرونی اور بیرونی ڈیٹیلنگ جو آپ کی گاڑی کو اس کی بہترین حالت میں واپس لاتی ہے۔",
  },
  brand: {
    name: "Dream Team",
    tagline: "Auto Detailing",
    homeAria: `${SITE.name} ہوم`,
  },
  nav: {
    menu: "مینو",
    home: "ہوم",
    services: "سروسز",
    packages: "پیکجز",
    work: "ہمارا کام",
    contact: "رابطہ",
    mainAria: "مین",
  },
  hero: {
    heading: "آپ کی گاڑی۔",
    headingAccent: "ہمارا جذبہ۔",
    lead: "پیشہ ورانہ اندرونی اور بیرونی ڈیٹیلنگ جو آپ کی گاڑی کو اس کی بہترین حالت میں واپس لاتی ہے۔",
    ctaBook: "اپنی ڈیٹیل بک کریں",
    ctaExplore: "ہماری سروسز دیکھیں",
    imageLabel: "ہیرو فوٹو: حقیقی ڈریم ٹیم ڈیٹیل",
  },
  services: {
    heading: "ہر تفصیل اہم ہے۔",
    items: [
      {
        id: "interior",
        title: "اندرونی ڈیٹیلنگ",
        description: "اندر ہر سطح، صاف اور مکمل۔",
        imageLabel: "اندرونی ڈیٹیلنگ فوٹو",
      },
      {
        id: "shampoo",
        title: "اپہولسٹری اور قالین شیمپو",
        description: "گہری صفائی شدہ کپڑا اور فرش۔",
        imageLabel: "شیمپو فوٹو",
      },
      {
        id: "leather",
        title: "چمڑے کی سیٹ صفائی اور حفاظت",
        description: "صاف اور محفوظ۔",
        imageLabel: "چمڑا فوٹو",
      },
      {
        id: "exterior",
        title: "بیرونی بنیادی واش",
        description: "پہیوں سے شیشے تک صاف فنش۔",
        imageLabel: "بیرونی واش فوٹو",
      },
      {
        id: "complete",
        title: "مکمل اندرونی اور بیرونی ڈیٹیلنگ",
        description: "اندر اور باہر مکمل ٹریٹمنٹ۔",
        imageLabel: "فل ڈیٹیل فوٹو",
      },
      {
        id: "engine",
        title: "انجن بے کی صفائی",
        description: "ہڈ کے نیچے، صاف۔",
        imageLabel: "انجن بے فوٹو",
      },
    ],
  },
  statement: {
    heading: "ہم صرف صاف نہیں کرتے۔ ہم ہر تفصیل کا خیال رکھتے ہیں۔",
    lead: "روزمرہ گاڑیوں پر حقیقی کام، احتیاط سے۔",
    imageLabel: "گاڑی کی فوٹو",
  },
  pricing: {
    heading: "پیکجز اور قیمتیں",
    callToBook: "بکنگ کے لیے کال کریں",
    note: "تمام قیمتیں معائنہ کے بعد تبدیل ہو سکتی ہیں۔",
    mostComplete: "سب سے مکمل",
    packages: [
      {
        id: "interior",
        title: "اندرونی ڈیٹیل پیکج",
        featured: false,
        prices: [
          { amount: "$135.99", label: "کارز" },
          { amount: "$155.99", label: "SUVs / وینز" },
        ],
        features: [
          "اپہولسٹری شیمپو",
          "قالین شیمپو",
          "ڈور پینل صفائی",
          "ایئر وینٹ صفائی",
          "چمڑے کی سیٹ صفائی / حفاظت",
          "اندرونی اور ٹرنک ویکیوم",
          "تمام شیشے صاف (صرف اندرونی)",
          "پلاسٹک چمک",
        ],
      },
      {
        id: "complete",
        title: "مکمل اندرونی اور بیرونی ڈیٹیل پیکج",
        featured: true,
        prices: [
          { amount: "$185.99", label: "کارز" },
          { amount: "$215.99", label: "SUVs / وینز" },
        ],
        features: [
          "فوم واش",
          "اپہولسٹری شیمپو",
          "قالین شیمپو",
          "ڈور پینل صفائی",
          "ایئر وینٹ صفائی",
          "چمڑے کی سیٹ صفائی",
          "اندرونی اور ٹرنک ویکیوم",
          "ڈیش بورڈ صفائی",
          "کیڑے ہٹانا",
          "تمام شیشے صاف",
          "ٹائر صفائی",
          "ٹائر ڈریس",
          "انجن بے صفائی",
          "پلاسٹک چمک",
        ],
      },
      {
        id: "exterior",
        title: "بیرونی ڈیٹیل پیکج (بنیادی واش)",
        featured: false,
        prices: [{ amount: "$30.00", label: "کارز / SUVs / وینز" }],
        features: [
          "کار واش",
          "ٹائر صفائی",
          "ٹائر ڈریس",
          "اندرونی ویکیوم",
          "تمام شیشے صاف",
        ],
      },
    ],
  },
  work: {
    heading: "حقیقی کام۔",
    lead: "ہمارے انسٹاگرام سے تصاویر، @dream_teamautodetailing۔",
    gallery: [
      { id: "g1", label: "اندرونی" },
      { id: "g2", label: "گندا قالین (پہلے)" },
      { id: "g3", label: "صاف قالین (بعد)" },
      { id: "g4", label: "اپہولسٹری صفائی" },
      { id: "g5", label: "بیرونی فنش" },
      { id: "g6", label: "چمڑے کی سیٹیں" },
      { id: "g7", label: "انجن بے" },
    ],
  },
  booking: {
    heading: "اپنی گاڑی کو وہ دیکھ بھال دینے کے لیے تیار ہیں جو وہ مستحق ہے؟",
    lead: "اپنی اگلی ڈیٹیل شیڈول کرنے کے لیے ڈریم ٹیم آٹو ڈیٹیلنگ سے رابطہ کریں۔",
    callNow: "ابھی کال کریں",
    imageLabel: "بکنگ پس منظر فوٹو",
  },
  footer: {
    blurb: "پیشہ ورانہ اندرونی اور بیرونی گاڑی ڈیٹیلنگ۔",
    copyright: `© 2026 ${SITE.name}۔ جملہ حقوق محفوظ ہیں۔`,
  },
};
