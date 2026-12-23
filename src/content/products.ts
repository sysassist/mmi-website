import type { LocalizedProductCategory } from "@/types/content";

export const productCategories: LocalizedProductCategory[] = [
  {
    slug: "hardware-building-materials",
    title: {
      en: "Hardware & Building Materials",
      ar: "العدد ومواد البناء",
    },
    description: {
      en: "Essential materials for construction and site work",
      ar: "مواد أساسية لأعمال البناء والمواقع الإنشائية",
    },
    image: "/assets/products/hardware-building-materials.png",
    items: [
      { en: "Cement", ar: "الإسمنت" },
      { en: "Concrete blocks", ar: "الطابوق الخرساني" },
      { en: "Bricks", ar: "الطوب" },
      { en: "Steel bars", ar: "قضبان الحديد" },
      { en: "Binding wire", ar: "سلك التربيط" },
      { en: "Nails and screws", ar: "المسامير والبراغي" },
      { en: "Waterproofing materials", ar: "مواد العزل المائي" },
      { en: "Adhesives and sealants", ar: "المواد اللاصقة وموانع التسرب" },
    ],
  },
  {
    slug: "plumbing-pipe-fittings",
    title: {
      en: "Plumbing & Pipe Fittings",
      ar: "السباكة ووصلات الأنابيب",
    },
    description: {
      en: "Water supply and drainage solutions for buildings and sites",
      ar: "حلول إمدادات المياه والصرف الصحي للمباني والمواقع",
    },
    image: "/assets/products/plumbing-pipe-fittings.png",
    items: [
      { en: "PVC and uPVC pipes", ar: "أنابيب PVC وuPVC" },
      { en: "PPR pipes", ar: "أنابيب PPR" },
      { en: "Pipe fittings", ar: "وصلات الأنابيب" },
      { en: "Valves", ar: "الصمامات" },
      { en: "Water tanks", ar: "خزانات المياه" },
      { en: "Pumps", ar: "المضخات" },
      { en: "Taps and mixers", ar: "الحنفيات والخلاطات" },
      { en: "Sanitary fittings", ar: "التجهيزات الصحية" },
    ],
  },
  {
    slug: "electrical-materials",
    title: {
      en: "Electrical Materials",
      ar: "المواد الكهربائية",
    },
    description: {
      en: "Power distribution and wiring supplies for any project",
      ar: "مستلزمات توزيع الطاقة والتمديدات الكهربائية لجميع المشاريع",
    },
    image: "/assets/products/electrical-materials.png",
    items: [
      { en: "Cables and wires", ar: "الكابلات والأسلاك" },
      { en: "Circuit breakers", ar: "القواطع الكهربائية" },
      { en: "Distribution boards", ar: "لوحات التوزيع" },
      { en: "Switches and sockets", ar: "المفاتيح والمقابس" },
      { en: "LED lighting", ar: "إضاءة LED" },
      { en: "Conduits", ar: "مواسير التمديدات الكهربائية" },
      { en: "Cable trays", ar: "حوامل الكابلات" },
      { en: "Insulation tape", ar: "شريط العزل الكهربائي" },
    ],
  },
  {
    slug: "construction-tools",
    title: {
      en: "Construction Tools & Equipment",
      ar: "أدوات ومعدات البناء",
    },
    description: {
      en: "Reliable tools for contractors and maintenance teams",
      ar: "أدوات موثوقة للمقاولين وفرق الصيانة",
    },
    image: "/assets/products/construction-tools.png",
    items: [
      { en: "Drill machines", ar: "المثاقب الكهربائية" },
      { en: "Grinders", ar: "أجهزة الجلخ والقص (الجلاخات)" },
      { en: "Cutting machines", ar: "مكائن القطع" },
      { en: "Hand tools", ar: "الأدوات اليدوية" },
      { en: "Measuring tapes", ar: "أشرطة القياس" },
      { en: "Spirit levels", ar: "موازين التسوية" },
      { en: "Ladders", ar: "السلالم" },
      { en: "Tool kits", ar: "أطقم العدد" },
    ],
  },
  {
    slug: "oilfield-valves-flanges",
    title: {
      en: "Oilfield Valves & Flanges",
      ar: "صمامات وفلنجات حقول النفط",
    },
    description: {
      en: "Flow control components for oilfield and industrial lines",
      ar: "مكونات التحكم بالتدفق لخطوط حقول النفط والخطوط الصناعية",
    },
    image: "/assets/products/oilfield-valves-flanges.png",
    items: [
      { en: "Gate valves", ar: "صمامات البوابة" },
      { en: "Ball valves", ar: "الصمامات الكروية" },
      { en: "Globe valves", ar: "صمامات الكرة الأرضية (Globe)" },
      { en: "Check valves", ar: "صمامات عدم الرجوع" },
      { en: "Butterfly valves", ar: "صمامات الفراشة" },
      { en: "Flanges", ar: "الفلنجات" },
      { en: "Gaskets", ar: "الحشوات (Gaskets)" },
      { en: "Stud bolts", ar: "مسامير الربط (Stud bolts)" },
    ],
  },
  {
    slug: "industrial-equipment",
    title: {
      en: "Industrial Equipment",
      ar: "المعدات الصناعية",
    },
    description: {
      en: "Equipment for workshops, plants and industrial operations",
      ar: "معدات للورش والمصانع والعمليات الصناعية",
    },
    image: "/assets/products/industrial-equipment.png",
    items: [
      { en: "Air compressors", ar: "ضواغط الهواء" },
      { en: "Water pumps", ar: "مضخات المياه" },
      { en: "Submersible pumps", ar: "المضخات الغاطسة" },
      { en: "Electric motors", ar: "المحركات الكهربائية" },
      { en: "Generators", ar: "المولدات الكهربائية" },
      { en: "Welding machines", ar: "مكائن اللحام" },
      { en: "Pressure gauges", ar: "مقاييس الضغط" },
      { en: "Hoses", ar: "الخراطيم الصناعية" },
    ],
  },
  {
    slug: "hvac",
    title: {
      en: "HVAC Products",
      ar: "منتجات التكييف والتهوية",
    },
    description: {
      en: "Cooling and ventilation supplies for all building types",
      ar: "مستلزمات التبريد والتهوية لجميع أنواع المباني",
    },
    image: "/assets/products/hvac.png",
    items: [
      { en: "Split air conditioners", ar: "مكيفات السبليت" },
      { en: "Ducting", ar: "مجاري الهواء" },
      { en: "Grilles and diffusers", ar: "شبكات وموزعات الهواء" },
      { en: "Thermostats", ar: "منظمات الحرارة" },
      { en: "Exhaust fans", ar: "مراوح الشفط والتهوية" },
      { en: "Copper pipes", ar: "الأنابيب النحاسية" },
      { en: "Insulation materials", ar: "مواد العزل الحراري" },
      { en: "Filters", ar: "الفلاتر" },
    ],
  },
  {
    slug: "safety-equipment",
    title: {
      en: "Safety Equipment",
      ar: "معدات السلامة",
    },
    description: {
      en: "Personal protective equipment for a safer workplace",
      ar: "معدات الحماية الشخصية لبيئة عمل أكثر أماناً",
    },
    image: "/assets/products/safety-equipment.png",
    items: [
      { en: "Safety helmets", ar: "خوذات السلامة" },
      { en: "High-visibility vests", ar: "السترات العاكسة" },
      { en: "Safety gloves", ar: "قفازات السلامة" },
      { en: "Safety shoes", ar: "أحذية السلامة" },
      { en: "Safety goggles", ar: "نظارات السلامة" },
      { en: "Ear protection", ar: "وسائل حماية السمع" },
      { en: "Face masks", ar: "أقنعة وكمامات الوجه" },
      { en: "Safety harnesses", ar: "أحزمة السلامة" },
    ],
  },
  {
    slug: "it-products",
    title: {
      en: "IT Products",
      ar: "منتجات تقنية المعلومات",
    },
    description: {
      en: "Computers, printers, networking, storage and security hardware",
      ar: "الحواسيب والطابعات ومعدات الشبكات والتخزين وأجهزة الأمان",
    },
    image: "/assets/products/it-products.png",
    items: [
      { en: "Computers", ar: "الحواسيب" },
      { en: "Printers", ar: "الطابعات" },
      { en: "Storage devices", ar: "أجهزة التخزين" },
      { en: "Networking equipment", ar: "معدات الشبكات" },
      { en: "CCTV cameras", ar: "كاميرات المراقبة" },
      {
        en: "Access control and time attendance devices",
        ar: "أجهزة التحكم بالدخول والحضور والانصراف",
      },
      { en: "Video intercoms", ar: "أجهزة الاتصال المرئي (الإنتركوم)" },
      { en: "Video conferencing equipment", ar: "معدات الاجتماعات المرئية" },
    ],
  },
  {
    slug: "kitchen-products",
    title: {
      en: "Kitchen Products",
      ar: "منتجات المطابخ",
    },
    description: {
      en: "Cookware, appliances and spares for home and commercial use",
      ar: "أواني الطهي والأجهزة وقطع الغيار للاستخدام المنزلي والتجاري",
    },
    image: "/assets/products/kitchen-products.png",
    items: [
      { en: "Cookware sets", ar: "أطقم أواني الطهي" },
      { en: "Pressure cookers", ar: "قدور الضغط" },
      { en: "Microwave ovens", ar: "أفران الميكروويف" },
      { en: "Kettles", ar: "الغلايات الكهربائية" },
      { en: "Toasters", ar: "محامص الخبز" },
      { en: "Blenders", ar: "الخلاطات" },
      { en: "Air fryers", ar: "القلايات الهوائية" },
      { en: "Spare parts", ar: "قطع الغيار" },
    ],
  },
];
