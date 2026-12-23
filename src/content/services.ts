import type { LocalizedServiceItem } from "@/types/content";

export const servicesContent: LocalizedServiceItem[] = [
  {
    slug: "logistics",
    title: {
      en: "Logistics Services",
      ar: "خدمات اللوجستيات",
    },
    summary: {
      en: "Coordinated sourcing and delivery of materials to your site or store, planned around your project schedule.",
      ar: "توفير منسق للمواد وتوصيلها إلى موقعكم أو مستودعكم وفق جدول مشروعكم الزمني.",
    },
    icon: "truck",
    scopeGroups: [
      {
        title: {
          en: "Sourcing & Site Delivery",
          ar: "التوريد والتوصيل للمواقع",
        },
        items: [
          {
            en: "Coordinated material sourcing across building, industrial, and oilfield categories",
            ar: "توريد منسق للمواد عبر فئات البناء والصناعة وحقول النفط",
          },
          {
            en: "Scheduled delivery to your project site or store",
            ar: "توصيل مجدول إلى موقع المشروع أو المستودع",
          },
          {
            en: "Delivery planning aligned with your project timeline",
            ar: "تخطيط التوصيل بما يتوافق مع الجدول الزمني لمشروعكم",
          },
        ],
      },
    ],
  },
  {
    slug: "it-services",
    title: {
      en: "IT Services",
      ar: "خدمات تقنية المعلومات",
    },
    summary: {
      en: "Technology solutions and reliable support tailored to local businesses.",
      ar: "حلول تقنية ودعم موثوق مصمم خصيصاً للشركات المحلية.",
    },
    icon: "cpu",
    scopeGroups: [
      {
        title: {
          en: "Camera & Surveillance",
          ar: "أنظمة الكاميرات والمراقبة",
        },
        items: [
          {
            en: "Design, installation, and configuration",
            ar: "التصميم والتركيب والتهيئة",
          },
          {
            en: "Dome, bullet, C-mount, PTZ, infrared, HD, IP, wireless, and explosion-proof cameras (subject to project requirements)",
            ar: "كاميرات القبة والأنبوبية وC-mount وPTZ والأشعة تحت الحمراء وHD وIP واللاسلكية والمضادة للانفجار (حسب متطلبات المشروع)",
          },
          {
            en: "System upgrades, video analytics, and maintenance",
            ar: "ترقية الأنظمة وتحليلات الفيديو والصيانة",
          },
        ],
      },
      {
        title: {
          en: "Networking & Structured Cabling",
          ar: "الشبكات والكابلات المهيكلة",
        },
        items: [
          {
            en: "Network infrastructure and fibre optic cabling",
            ar: "البنية التحتية للشبكات وكابلات الألياف البصرية",
          },
          {
            en: "Enterprise Wi-Fi deployment",
            ar: "نشر شبكات الواي فاي للمؤسسات",
          },
          {
            en: "Voice and data structured cabling",
            ar: "تمديدات الكابلات المهيكلة للصوت والبيانات",
          },
        ],
      },
      {
        title: {
          en: "Video Conferencing & Meeting Rooms",
          ar: "أنظمة الاجتماعات المرئية وغرف الاجتماعات",
        },
        items: [
          {
            en: "Logitech and Yealink conferencing systems",
            ar: "أنظمة الاجتماعات من Logitech وYealink",
          },
          {
            en: "Compatible with Zoom and Microsoft Teams",
            ar: "متوافقة مع Zoom وMicrosoft Teams",
          },
          {
            en: "Scalable from huddle rooms to conference halls",
            ar: "حلول مرنة من غرف الاجتماعات الصغيرة إلى قاعات المؤتمرات",
          },
        ],
      },
      {
        title: {
          en: "Security & Access Systems",
          ar: "أنظمة الأمن والتحكم بالدخول",
        },
        items: [
          {
            en: "Access control and time attendance",
            ar: "أنظمة التحكم بالدخول والحضور والانصراف",
          },
          {
            en: "Video intercoms",
            ar: "أنظمة الاتصال المرئي (الإنتركوم)",
          },
          {
            en: "Gate barriers",
            ar: "حواجز البوابات",
          },
        ],
      },
      {
        title: {
          en: "AI, Supplies & Maintenance",
          ar: "الذكاء الاصطناعي والمستلزمات والصيانة",
        },
        items: [
          {
            en: "AI and Machine Learning solutions",
            ar: "حلول الذكاء الاصطناعي وتعلم الآلة",
          },
          {
            en: "IT supplies and hardware procurement",
            ar: "توريد مستلزمات وأجهزة تقنية المعلومات",
          },
          {
            en: "Annual Maintenance Contracts (AMC)",
            ar: "عقود الصيانة السنوية (AMC)",
          },
        ],
      },
    ],
  },
  {
    slug: "smatv-iptv-satellite",
    title: {
      en: "SMATV, IPTV & Satellite Dish",
      ar: "أنظمة SMATV وIPTV وأطباق الأقمار الصناعية",
    },
    summary: {
      en: "Satellite dish installation, single-cable SMATV distribution, and IPTV over your existing internet infrastructure.",
      ar: "تركيب أطباق الأقمار الصناعية وتوزيع SMATV عبر كابل واحد وبث IPTV عبر البنية التحتية الحالية للإنترنت.",
    },
    icon: "satellite-dish",
    scopeGroups: [
      {
        title: {
          en: "Satellite & Distribution Systems",
          ar: "أنظمة الأقمار الصناعية والتوزيع",
        },
        items: [
          {
            en: "Satellite dish installation for diverse applications",
            ar: "تركيب أطباق الأقمار الصناعية لمختلف التطبيقات",
          },
          {
            en: "SMATV: multiple satellite and broadcast signals combined and distributed over a single cable network across your premises",
            ar: "SMATV: دمج وتوزيع إشارات متعددة للأقمار الصناعية والبث عبر شبكة كابل واحدة في جميع أنحاء المنشأة",
          },
          {
            en: "IPTV: TV channels and Video on Demand over your existing internet infrastructure",
            ar: "IPTV: القنوات التلفزيونية والفيديو حسب الطلب عبر البنية التحتية الحالية للإنترنت",
          },
        ],
      },
    ],
  },
  {
    slug: "inventory-audit",
    title: {
      en: "Inventory Physical Verification, Cleanup & Audit",
      ar: "الجرد الفعلي للمخزون والتنظيم والتدقيق",
    },
    summary: {
      en: "Physical stock counting, reconciliation with records, identification of obsolete or damaged items, store cleanup and a clear audit report.",
      ar: "عدّ المخزون فعلياً ومطابقته مع السجلات وتحديد الأصناف التالفة أو الراكدة وتنظيم المستودع وتقديم تقرير تدقيق واضح.",
    },
    icon: "clipboard-check",
    scopeGroups: [
      {
        title: {
          en: "Verification & Store Audit",
          ar: "التحقق وتدقيق المستودعات",
        },
        items: [
          {
            en: "Physical stock counting and verification",
            ar: "العدّ الفعلي للمخزون والتحقق منه",
          },
          {
            en: "Reconciliation with existing inventory records",
            ar: "المطابقة مع سجلات المخزون الحالية",
          },
          {
            en: "Identification of obsolete or damaged items",
            ar: "تحديد الأصناف المتقادمة أو التالفة",
          },
          {
            en: "Store cleanup and clear audit reporting",
            ar: "تنظيم المستودع وإعداد تقارير تدقيق واضحة",
          },
        ],
      },
    ],
  },
];
