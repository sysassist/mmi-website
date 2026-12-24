import type { LocalizedAboutContent, LocalizedHomeContent } from "@/types/content";

export const homeContent: LocalizedHomeContent = {
  hero: {
    eyebrow: {
      en: "Riyada Certified · Since 1993",
      ar: "معتمدة من ريادة · منذ 1993",
    },
    headline: {
      en: "Supplying Oman’s industry with confidence",
      ar: "تزويد قطاع الصناعة في عُمان بثقة",
    },
    subtext: {
      en: "Your trusted partner for Building Material, Hardware, Electrical, Safety & Tools, Oilfield, Kitchen Spare Parts & Products and IT Supplies.",
      ar: "شريككم الموثوق لمواد البناء، والأدوات المعدنية، والمواد الكهربائية، ومعدات السلامة والأدوات، ومستلزمات حقول النفط، وقطع غيار ومنتجات المطابخ، ومستلزمات تقنية المعلومات.",
    },
    primaryCta: {
      label: { en: "View All Products", ar: "عرض جميع المنتجات" },
      href: "/products",
    },
    secondaryCta: {
      label: { en: "View All Services", ar: "عرض جميع الخدمات" },
      href: "/services",
    },
    image: {
      src: "/assets/hero/hero-materials.jpeg",
      alt: {
        en: "Building materials, industrial hardware, and oilfield supplies at Mohamed Murad International",
        ar: "مواد البناء والأدوات الصناعية ومستلزمات حقول النفط لدى Mohamed Murad International",
      },
    },
  },
  intro: {
    eyebrow: { en: "About MMI", ar: "عن MMI" },
    title: {
      en: "Over three decades of industrial supply in Oman",
      ar: "أكثر من ثلاثة عقود في التوريد الصناعي في عُمان",
    },
    body: {
      en: "Mohamed Murad International was set up in the year 1993. Over the years we have specialised in providing diverse building material and oilfield products. Our focus is to provide high-quality building material products to local businesses to ensure their operational efficiency and growth.",
      ar: "تأسست Mohamed Murad International في عام 1993. وعلى مدار السنوات، تخصصنا في توفير مجموعة متنوعة من مواد البناء ومستلزمات حقول النفط. وينصب تركيزنا على تزويد الشركات المحلية بمواد بناء عالية الجودة لدعم كفاءتها التشغيلية ونموها.",
    },
    stats: [
      {
        value: "30+",
        label: { en: "Years of experience", ar: "عاماً من الخبرة" },
      },
      {
        value: "10+",
        label: { en: "Product categories", ar: "فئات منتجات" },
      },
      {
        value: "18+",
        label: { en: "Trusted brands", ar: "علامة تجارية موثوقة" },
      },
    ],
  },
  sections: {
    products: {
      eyebrow: { en: "Product Portfolio", ar: "محفظة المنتجات" },
      title: {
        en: "Trusted Brands with Wide Range Products",
        ar: "علامات تجارية موثوقة وتشكيلة واسعة من المنتجات",
      },
    },
    services: {
      eyebrow: { en: "Our Services", ar: "خدماتنا" },
      title: {
        en: "Solutions beyond supply",
        ar: "حلول تتجاوز التوريد",
      },
    },
    brands: {
      eyebrow: { en: "Industrial & Building", ar: "الصناعة والبناء" },
      title: {
        en: "Trusted Brands",
        ar: "علامات تجارية موثوقة",
      },
    },
    itBrands: {
      eyebrow: { en: "Technology Partners", ar: "شركاء التقنية" },
      title: {
        en: "Trusted IT Brands",
        ar: "علامات تقنية معلومات موثوقة",
      },
    },
    clients: {
      eyebrow: { en: "Our Relationships", ar: "شراكاتنا" },
      title: {
        en: "Trusted Clients",
        ar: "عملاؤنا الموثوقون",
      },
    },
  },
  whyChoose: {
    eyebrow: { en: "Why MMI", ar: "لماذا MMI" },
    title: { en: "Why Choose MMI", ar: "لماذا تختار MMI" },
    items: [
      {
        icon: "calendar",
        title: { en: "Since 1993", ar: "منذ عام 1993" },
        description: {
          en: "Over three decades of experience in Oman",
          ar: "أكثر من ثلاثة عقود من الخبرة في عُمان",
        },
      },
      {
        icon: "award",
        title: { en: "Riyada Certified", ar: "معتمدة من ريادة" },
        description: {
          en: "Riyada certified company",
          ar: "شركة معتمدة من ريادة",
        },
      },
      {
        icon: "layers",
        title: { en: "One Supplier", ar: "مورّد واحد" },
        description: {
          en: "Industrial, building and IT needs",
          ar: "احتياجات الصناعة والبناء وتقنية المعلومات",
        },
      },
      {
        icon: "phone-call",
        title: { en: "Direct Support", ar: "دعم مباشر" },
        description: {
          en: "Quick enquiry by phone or WhatsApp",
          ar: "استفسار سريع عبر الهاتف أو واتساب",
        },
      },
    ],
  },
  closingCta: {
    eyebrow: { en: "Work With MMI", ar: "اعمل مع MMI" },
    title: {
      en: "Need reliable supply for your next project?",
      ar: "هل تحتاج إلى توريد موثوق لمشروعك القادم؟",
    },
    subtitle: {
      en: "Speak directly with our team in Ruwi, Muscat for quotations, bulk orders, and technical enquiries.",
      ar: "تواصل مباشرة مع فريقنا في روي، مسقط للحصول على عروض الأسعار وطلبات الجملة والاستفسارات الفنية.",
    },
    callLabel: {
      en: "Call Us",
      ar: "اتصل بنا",
    },
    whatsappLabel: {
      en: "WhatsApp Enquiry",
      ar: "استفسار عبر واتساب",
    },
  },
};

export const aboutContent: LocalizedAboutContent = {
  eyebrow: {
    en: "Riyada Certified · Since 1993",
    ar: "معتمدة من ريادة · منذ 1993",
  },
  title: {
    en: "About Mohamed Murad International",
    ar: "عن Mohamed Murad International",
  },
  paragraphs: [
    {
      en: "Mohamed Murad International (MMI) is a Riyada-certified company established in 1993, with over three decades of experience serving Oman’s Building Materials, Hardware, Oilfield, HVAC, Kitchen Items, MEP, IT and Industrial sectors.",
      ar: "تُعد Mohamed Murad International (MMI) شركة معتمدة من ريادة تأسست عام 1993، وتتمتع بخبرة تتجاوز ثلاثة عقود في خدمة قطاعات مواد البناء، والأدوات المعدنية، وحقول النفط، والتكييف والتهوية، ومستلزمات المطابخ، والأعمال الكهروميكانيكية، وتقنية المعلومات، والقطاع الصناعي في سلطنة عُمان.",
    },
    {
      en: "Since our establishment, we have built a strong reputation for delivering a diverse range of quality products and solutions tailored to meet the evolving requirements of our clients. Our extensive product portfolio, industry knowledge and commitment to customer satisfaction enable us to serve businesses across various sectors.",
      ar: "منذ تأسيسنا، بنينا سمعة راسخة في تقديم مجموعة متنوعة من المنتجات والحلول عالية الجودة المصممة لتلبية الاحتياجات المتجددة لعملائنا. وتتيح لنا محفظتنا الواسعة من المنتجات ومعرفتنا بالسوق والتزامنا برضا العملاء خدمة الشركات عبر مختلف القطاعات.",
    },
    {
      en: "We also deliver innovative technology solutions and reliable support services for local businesses, combining smart, scalable systems with ongoing maintenance and insight into local business needs.",
      ar: "كما نقدم حلولاً تقنية مبتكرة وخدمات دعم موثوقة للشركات المحلية، حيث نجمع بين الأنظمة الذكية القابلة للتوسع والصيانة المستمرة والفهم العميق لاحتياجات الأعمال المحلية.",
    },
  ],
  mission: {
    title: { en: "Our Mission", ar: "رسالتنا" },
    body: {
      en: "To provide high-quality building materials, industrial products and reliable solutions that support our customers’ operational efficiency, business continuity and sustainable growth. We remain committed to building long-term partnerships through quality, reliability and professional service.",
      ar: "توفير مواد بناء عالية الجودة ومنتجات صناعية وحلول موثوقة تدعم الكفاءة التشغيلية لعملائنا واستمرارية أعمالهم ونموهم المستدام. ونلتزم ببناء شراكات طويلة الأمد من خلال الجودة والموثوقية والخدمة المهنية.",
    },
  },
  vision: {
    title: { en: "Our Vision", ar: "رؤيتنا" },
    body: {
      en: "To be Oman’s most trusted supply partner for industrial, building and technology needs.",
      ar: "أن نكون شريك التوريد الأكثر موثوقية في عُمان لاحتياجات الصناعة والبناء والتقنية.",
    },
  },
  sectorGroups: [
    {
      title: { en: "Supply Categories", ar: "فئات التوريد" },
      items: [
        {
          label: { en: "Building Materials", ar: "مواد البناء" },
          icon: "building-2",
          href: "/products/hardware-building-materials",
        },
        {
          label: { en: "Hardware", ar: "العدد والأدوات المعدنية" },
          icon: "wrench",
          href: "/products/hardware-building-materials",
        },
        {
          label: { en: "Electrical", ar: "المواد الكهربائية" },
          icon: "zap",
          href: "/products/electrical-materials",
        },
        {
          label: { en: "Plumbing", ar: "السباكة" },
          icon: "droplets",
          href: "/products/plumbing-pipe-fittings",
        },
        {
          label: { en: "Oilfield", ar: "حقول النفط" },
          icon: "fuel",
          href: "/products/oilfield-valves-flanges",
        },
        {
          label: { en: "HVAC", ar: "التكييف والتهوية" },
          icon: "wind",
          href: "/products/hvac",
        },
        {
          label: { en: "MEP", ar: "الأعمال الكهروميكانيكية (MEP)" },
          icon: "cog",
          href: "/products",
        },
        {
          label: { en: "Safety & Tools", ar: "معدات السلامة والأدوات" },
          icon: "hard-hat",
          href: "/products/safety-equipment",
        },
        {
          label: { en: "Kitchen Items", ar: "مستلزمات المطابخ" },
          icon: "utensils-crossed",
          href: "/products/kitchen-products",
        },
        {
          label: { en: "IT", ar: "تقنية المعلومات" },
          icon: "cpu",
          href: "/products/it-products",
        },
        {
          label: { en: "Industrial", ar: "القطاع الصناعي" },
          icon: "factory",
          href: "/products/industrial-equipment",
        },
      ],
    },
    {
      title: {
        en: "Client Sectors (technology solutions)",
        ar: "قطاعات العملاء (الحلول التقنية)",
      },
      items: [
        { label: { en: "Corporate", ar: "الشركات" }, icon: "briefcase" },
        { label: { en: "Education", ar: "التعليم" }, icon: "graduation-cap" },
        { label: { en: "Healthcare", ar: "الرعاية الصحية" }, icon: "heart-pulse" },
        { label: { en: "Government", ar: "الجهات الحكومية" }, icon: "landmark" },
      ],
    },
  ],
};
