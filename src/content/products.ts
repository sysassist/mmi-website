import type { LocalizedProductCategory } from "@/types/content";

export const productCategories: LocalizedProductCategory[] = [
  {
    slug: "hardware-building-materials",
    title: {
      en: "Hardware & Building Materials",
      ar: "العدد ومواد البناء",
    },
    description: {
      en: "Cement, blocks, bricks, steel bars and site essentials",
      ar: "الإسمنت والطابوق والطوب وقضبان الحديد ومستلزمات المواقع",
    },
    image: "/assets/products/hardware-building-materials.png",
    items: [
      { en: "Cement", ar: "الإسمنت" },
      { en: "Blocks", ar: "الطابوق" },
      { en: "Bricks", ar: "الطوب" },
      { en: "Steel bars", ar: "قضبان الحديد" },
      { en: "Site essentials", ar: "مستلزمات المواقع" },
    ],
  },
  {
    slug: "plumbing-pipe-fittings",
    title: {
      en: "Plumbing & Pipe Fittings",
      ar: "السباكة ووصلات الأنابيب",
    },
    description: {
      en: "Pipes, fittings and valves for water systems",
      ar: "الأنابيب والوصلات والصمامات لأنظمة المياه",
    },
    image: "/assets/products/plumbing-pipe-fittings.png",
    items: [
      { en: "Pipes", ar: "الأنابيب" },
      { en: "Pipe fittings", ar: "وصلات الأنابيب" },
      { en: "Water system valves", ar: "صمامات أنظمة المياه" },
    ],
  },
  {
    slug: "electrical-materials",
    title: {
      en: "Electrical Materials",
      ar: "المواد الكهربائية",
    },
    description: {
      en: "Cables, breakers, switches, sockets and accessories",
      ar: "الكابلات والقواطع والمفاتيح والمقابس والملحقات",
    },
    image: "/assets/products/electrical-materials.png",
    items: [
      { en: "Cables", ar: "الكابلات" },
      { en: "Breakers", ar: "القواطع الكهربائية" },
      { en: "Switches", ar: "المفاتيح" },
      { en: "Sockets", ar: "المقابس" },
      { en: "Accessories", ar: "الملحقات الكهربائية" },
    ],
  },
  {
    slug: "construction-tools",
    title: {
      en: "Construction Tools & Equipment",
      ar: "أدوات ومعدات البناء",
    },
    description: {
      en: "Power tools, hand tools and measuring tools",
      ar: "الأدوات الكهربائية واليدوية وأدوات القياس",
    },
    image: "/assets/products/construction-tools.png",
    items: [
      { en: "Power tools", ar: "الأدوات الكهربائية" },
      { en: "Hand tools", ar: "الأدوات اليدوية" },
      { en: "Measuring tools", ar: "أدوات القياس" },
    ],
  },
  {
    slug: "oilfield-valves-flanges",
    title: {
      en: "Oilfield Valves & Flanges",
      ar: "صمامات وفلنجات حقول النفط",
    },
    description: {
      en: "Gate valves, ball valves and flanges",
      ar: "صمامات البوابة والصمامات الكروية والفلنجات",
    },
    image: "/assets/products/oilfield-valves-flanges.png",
    items: [
      { en: "Gate valves", ar: "صمامات البوابة" },
      { en: "Ball valves", ar: "الصمامات الكروية" },
      { en: "Flanges", ar: "الفلنجات" },
    ],
  },
  {
    slug: "industrial-equipment",
    title: {
      en: "Industrial Equipment",
      ar: "المعدات الصناعية",
    },
    description: {
      en: "Compressors, pumps and gauges",
      ar: "الضواغط والمضخات وأجهزة القياس",
    },
    image: "/assets/products/industrial-equipment.png",
    items: [
      { en: "Compressors", ar: "الضواغط" },
      { en: "Pumps", ar: "المضخات" },
      { en: "Gauges", ar: "أجهزة القياس" },
    ],
  },
  {
    slug: "hvac",
    title: {
      en: "HVAC Products",
      ar: "منتجات التكييف والتهوية",
    },
    description: {
      en: "Air conditioners, ducting, grilles and thermostats",
      ar: "مكيفات الهواء ومجاري الهواء والشبكات ومنظمات الحرارة",
    },
    image: "/assets/products/hvac.png",
    items: [
      { en: "Air conditioners", ar: "مكيفات الهواء" },
      { en: "Ducting", ar: "مجاري الهواء" },
      { en: "Grilles", ar: "شبكات التهوية" },
      { en: "Thermostats", ar: "منظمات الحرارة" },
    ],
  },
  {
    slug: "safety-equipment",
    title: {
      en: "Safety Equipment",
      ar: "معدات السلامة",
    },
    description: {
      en: "Helmets, vests, gloves, boots and hearing protection",
      ar: "الخوذات والسترات والقفازات والأحذية ووسائل حماية السمع",
    },
    image: "/assets/products/safety-equipment.png",
    items: [
      { en: "Helmets", ar: "الخوذات" },
      { en: "High-visibility vests", ar: "السترات العاكسة" },
      { en: "Gloves", ar: "القفازات" },
      { en: "Safety boots", ar: "أحذية السلامة" },
      { en: "Hearing protection", ar: "وسائل حماية السمع" },
    ],
  },
  {
    slug: "it-products",
    title: {
      en: "IT Products",
      ar: "منتجات تقنية المعلومات",
    },
    description: {
      en: "Computers, printers, networking and storage",
      ar: "الحواسيب والطابعات ومعدات الشبكات والتخزين",
    },
    image: "/assets/products/it-products.png",
    items: [
      { en: "Computers", ar: "الحواسيب" },
      { en: "Printers", ar: "الطابعات" },
      { en: "Networking equipment", ar: "معدات الشبكات" },
      { en: "Storage", ar: "أجهزة التخزين" },
    ],
  },
  {
    slug: "kitchen-products",
    title: {
      en: "Kitchen Products",
      ar: "منتجات المطابخ",
    },
    description: {
      en: "Cookware, appliances and kitchen spare parts",
      ar: "أواني الطهي والأجهزة وقطع غيار المطابخ",
    },
    image: "/assets/products/kitchen-products.png",
    items: [
      { en: "Cookware", ar: "أواني الطهي" },
      { en: "Appliances", ar: "الأجهزة" },
      { en: "Kitchen spare parts", ar: "قطع غيار المطابخ" },
    ],
  },
];
