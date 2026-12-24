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
    intro: [
      {
        en: "Mohamed Murad International delivers innovative technology solutions and reliable support services tailored to the needs of local businesses.",
        ar: "تقدم Mohamed Murad International حلولاً تقنية مبتكرة وخدمات دعم موثوقة مصممة خصيصاً لتلبية احتياجات الشركات المحلية.",
      },
      {
        en: "What drives us is the goal to enhance the operational performance of local businesses through smart, scalable technology solutions, ongoing maintenance and reliable support. We take pride in combining expertise with insight into local business needs.",
        ar: "ما يدفعنا هو هدف تعزيز الأداء التشغيلي للشركات المحلية من خلال حلول تقنية ذكية وقابلة للتوسع، وصيانة مستمرة، ودعم موثوق. ونفخر بالجمع بين الخبرة التقنية والفهم العميق لاحتياجات الأعمال المحلية.",
      },
    ],
    checklist: {
      title: {
        en: "Our Specialized Services",
        ar: "خدماتنا المتخصصة",
      },
      items: [
        { en: "Camera and Surveillance", ar: "أنظمة الكاميرات والمراقبة" },
        { en: "Video Intercoms", ar: "أنظمة الاتصال المرئي (الإنتركوم)" },
        { en: "AI and Machine Learning Solutions", ar: "حلول الذكاء الاصطناعي وتعلم الآلة" },
        { en: "Meeting Room Solutions", ar: "حلول غرف الاجتماعات" },
        { en: "Access Control and Time Attendance Systems", ar: "أنظمة التحكم بالدخول والحضور والانصراف" },
        { en: "Gate Barriers", ar: "حواجز البوابات" },
        { en: "Total Networking Solutions", ar: "حلول الشبكات المتكاملة" },
        { en: "Structured Cabling", ar: "الكابلات المهيكلة" },
        { en: "Design and Installation", ar: "التصميم والتركيب" },
        { en: "Maintenance Contracts (AMC)", ar: "عقود الصيانة السنوية (AMC)" },
        { en: "IT Supplies", ar: "مستلزمات تقنية المعلومات" },
        { en: "Inventory Physical Verification, Cleanup and Audit Works", ar: "أعمال الجرد الفعلي للمخزون والتنظيم والتدقيق" },
      ],
    },
    detailBlocks: [
      {
        title: {
          en: "Camera and Surveillance Systems",
          ar: "أنظمة الكاميرات والمراقبة",
        },
        image: {
          src: "/assets/it-services/cctv.jpg",
          alt: {
            en: "CCTV camera and surveillance systems by MMI",
            ar: "أنظمة كاميرات المراقبة من MMI",
          },
          width: 857,
          height: 799,
          placement: "side",
        },
        paragraphs: [
          {
            en: "Our team delivers state-of-the-art camera and surveillance solutions designed to safeguard your assets and ensure peace of mind. We handle the entire process, from system design and seamless installation to precise configuration, integrating the latest security technologies.",
            ar: "يقدم فريقنا أحدث حلول الكاميرات والمراقبة المصممة لحماية أصولكم ومنحكم راحة البال. ونتولى العملية كاملة، بدءاً من تصميم النظام والتركيب السلس وصولاً إلى التهيئة الدقيقة، مع دمج أحدث تقنيات الأمان.",
          },
        ],
        subGroups: [
          {
            title: {
              en: "Camera types:",
              ar: "أنواع الكاميرات:",
            },
            items: [
              {
                label: { en: "Standard and specialised cameras:", ar: "كاميرات قياسية ومتخصصة:" },
                text: { en: "Dome, Bullet, C-Mount", ar: "كاميرات القبة (Dome) والأنبوبية (Bullet) وC-Mount" },
              },
              {
                label: { en: "Dynamic coverage:", ar: "تغطية ديناميكية:" },
                text: { en: "PTZ (Pan, Tilt, Zoom)", ar: "كاميرات PTZ المتحركة" },
              },
              {
                label: { en: "Enhanced visibility:", ar: "رؤية محسّنة:" },
                text: { en: "Infrared / Night Vision, High Definition (HD)", ar: "الأشعة تحت الحمراء / الرؤية الليلية، عالية الدقة (HD)" },
              },
              {
                label: { en: "Connectivity and flexibility:", ar: "اتصال ومرونة:" },
                text: { en: "Network / IP, Wireless", ar: "شبكية (IP) ولاسلكية" },
              },
              {
                label: { en: "Industrial grade:", ar: "فئة صناعية:" },
                text: { en: "Explosion-proof cameras (subject to project requirements)", ar: "كاميرات مضادة للانفجار (حسب متطلبات المشروع)" },
              },
            ],
          },
          {
            title: {
              en: "We assist businesses and individuals throughout Oman with:",
              ar: "نساعد الشركات والأفراد في جميع أنحاء عُمان في:",
            },
            items: [
              {
                text: { en: "New CCTV system installations", ar: "تركيب أنظمة كاميرات المراقبة (CCTV) الجديدة" },
              },
              {
                text: { en: "Integration of CCTV software and video analytics", ar: "تكامل برمجيات المراقبة وتحليلات الفيديو" },
              },
              {
                text: { en: "Upgrades to existing camera setups", ar: "ترقية أنظمة الكاميرات الحالية" },
              },
              {
                text: { en: "System maintenance", ar: "صيانة الأنظمة" },
              },
            ],
          },
        ],
      },
      {
        title: {
          en: "Networking and Structured Cabling",
          ar: "الشبكات والكابلات المهيكلة",
        },
        paragraphs: [
          {
            en: "We provide robust connectivity solutions for all your devices. Our expert team designs and implements reliable wired and wireless networks tailored to your specific requirements.",
            ar: "نوفر حلول اتصال موثوقة لجميع أجهزتكم. ويقوم فريقنا المختص بتصميم وتنفيذ شبكات سلكية ولاسلكية عالية الاعتمادية مصممة وفق متطلباتكم الخاصة.",
          },
        ],
        subGroups: [
          {
            items: [
              {
                label: { en: "Network Installation:", ar: "تركيب الشبكات:" },
                text: {
                  en: "Network installation services for diverse needs, including internet connectivity, data transfer, surveillance, and corporate and educational solutions.",
                  ar: "خدمات تركيب الشبكات لمختلف الاحتياجات، بما في ذلك الاتصال بالإنترنت ونقل البيانات والمراقبة وحلول الشركات والمؤسسات التعليمية.",
                },
                image: {
                  src: "/assets/it-services/network-installation.jpg",
                  alt: {
                    en: "Enterprise network rack and switch installation",
                    ar: "تركيب خزائن ومبدلات الشبكات للمؤسسات",
                  },
                  width: 423,
                  height: 279,
                  placement: "side",
                },
              },
              {
                label: { en: "Fibre Optic Installation:", ar: "تركيب الألياف البصرية:" },
                text: {
                  en: "Our installers deliver fibre optic network solutions using advanced techniques, ensuring your infrastructure is ready for the demands of future technology.",
                  ar: "يقدم فريقنا حلول شبكات الألياف البصرية باستخدام أحدث التقنيات، لضمان جاهزية بنيتكم التحتية لمتطلبات التقنية المستقبلية.",
                },
                image: {
                  src: "/assets/it-services/fiber-optic.jpg",
                  alt: {
                    en: "Fibre optic cabling and patch panel connections",
                    ar: "توصيلات وكابلات الألياف البصرية",
                  },
                  width: 423,
                  height: 279,
                  placement: "side",
                },
              },
              {
                label: { en: "Voice and Data Solutions:", ar: "حلول الصوت والبيانات:" },
                text: {
                  en: "Installation services that ensure seamless communication and data flow for your organisation.",
                  ar: "خدمات تركيب تضمن تواصلاً سلساً وتدفقاً موثوقاً للبيانات داخل مؤسستكم.",
                },
                image: {
                  src: "/assets/it-services/voice-data.jpg",
                  alt: {
                    en: "Business voice and data communication support",
                    ar: "حلول اتصالات الصوت والبيانات للأعمال",
                  },
                  width: 423,
                  height: 279,
                  placement: "side",
                },
              },
              {
                label: { en: "Wi-Fi Installation:", ar: "تركيب شبكات الواي فاي:" },
                text: {
                  en: "We analyse your needs to provide the best Wi-Fi connectivity solutions for optimal performance.",
                  ar: "نحلل احتياجاتكم لتوفير أفضل حلول الاتصال اللاسلكي (Wi-Fi) لتحقيق أعلى أداء.",
                },
                image: {
                  src: "/assets/it-services/wifi.jpg",
                  alt: {
                    en: "Wireless router and enterprise Wi-Fi access point",
                    ar: "جهاز توجيه لاسلكي وشبكة واي فاي",
                  },
                  width: 423,
                  height: 279,
                  placement: "side",
                },
              },
              {
                label: { en: "Structured Cabling:", ar: "الكابلات المهيكلة:" },
                text: {
                  en: "Efficient and reliable cabling infrastructure that simplifies complex networks while ensuring reliability and sustainability.",
                  ar: "بنية تحتية فعالة وموثوقة للكابلات تبسّط الشبكات المعقدة مع ضمان الاعتمادية والاستدامة.",
                },
                image: {
                  src: "/assets/it-services/structured-cabling.jpg",
                  alt: {
                    en: "Structured cabling and distribution cabinet wiring",
                    ar: "تمديدات الكابلات المهيكلة ولوحة التوزيع",
                  },
                  width: 423,
                  height: 279,
                  placement: "side",
                },
              },
            ],
          },
        ],
      },
      {
        title: {
          en: "Video Conferencing and Meeting Rooms",
          ar: "أنظمة الاجتماعات المرئية وغرف الاجتماعات",
        },
        image: {
          src: "/assets/it-services/meeting-room.jpg",
          alt: {
            en: "Video conferencing and meeting room installation",
            ar: "أنظمة الاجتماعات المرئية وغرف الاجتماعات",
          },
          width: 910,
          height: 709,
          placement: "side",
        },
        paragraphs: [
          {
            en: "We provide video conferencing solutions featuring systems from Logitech and Yealink, with high-definition visuals, clear audio and compatibility with platforms such as Zoom and Microsoft Teams.",
            ar: "نوفر حلول الاجتماعات المرئية باستخدام أنظمة من Logitech وYealink، مع جودة صورة عالية الدقة وصوت واضح وتوافق تام مع منصات مثل Zoom وMicrosoft Teams.",
          },
          {
            en: "We tailor solutions to any environment, from small huddle rooms to large conference facilities. Our service includes installation, integration and reliable post-sales support for corporate, educational, healthcare and government clients.",
            ar: "نصمم حلولاً تناسب أي بيئة عمل، من غرف الاجتماعات الصغيرة إلى قاعات المؤتمرات الكبيرة. وتشمل خدماتنا التركيب والتكامل ودعم ما بعد البيع الموثوق لعملائنا في قطاعات الشركات والتعليم والرعاية الصحية والجهات الحكومية.",
          },
        ],
      },
    ],
    statementCards: [
      {
        title: { en: "IT Vision", ar: "رؤيتنا في تقنية المعلومات" },
        body: {
          en: "To be the leading and most trusted provider of exceptional IT solutions and technical support, consistently exceeding client expectations through our commitment to excellence and unwavering focus on customer satisfaction.",
          ar: "أن نكون المزود الرائد والأكثر موثوقية لحلول تقنية المعلومات المتميزة والدعم الفني، متجاوزين توقعات العملاء باستمرار من خلال التزامنا بالتميز وتركيزنا الدائم على رضا العملاء.",
        },
      },
      {
        title: { en: "IT Mission", ar: "رسالتنا في تقنية المعلومات" },
        body: {
          en: "To deliver strategic and cost-efficient IT solutions that integrate the most current technologies into the region. We are committed to accelerating the growth of local enterprises, ensuring they achieve maximum impact and efficiency from every solution we provide.",
          ar: "تقديم حلول تقنية معلومات استراتيجية وفعالة من حيث التكلفة تدمج أحدث التقنيات في المنطقة. ونلتزم بتسريع نمو الشركات المحلية وضمان تحقيق أقصى أثر وكفاءة من كل حل نقدمه.",
        },
      },
      {
        title: { en: "Our goal", ar: "هدفنا" },
        body: {
          en: "To provide a wide range of products at the best possible price, and to keep growing and expanding.",
          ar: "توفير مجموعة واسعة من المنتجات بأفضل سعر ممكن، ومواصلة النمو والتوسع.",
        },
      },
    ],
    scopeGroups: [],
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
    detailBlocks: [
      {
        title: {
          en: "Satellite Dish, SMATV and IPTV",
          ar: "أطباق الأقمار الصناعية وأنظمة SMATV وIPTV",
        },
        image: {
          src: "/assets/it-services/satellite-dish.jpg",
          alt: {
            en: "Satellite dish installation for SMATV and IPTV systems",
            ar: "تركيب أطباق الأقمار الصناعية لأنظمة SMATV وIPTV",
          },
          width: 1524,
          height: 775,
          placement: "top",
        },
        paragraphs: [
          {
            en: "We provide comprehensive satellite dish installation services for diverse applications.",
            ar: "نقدم خدمات شاملة لتركيب أطباق الأقمار الصناعية لمختلف التطبيقات.",
          },
        ],
        subGroups: [
          {
            items: [
              {
                label: {
                  en: "SMATV (Satellite Master Antenna Television):",
                  ar: "SMATV (نظام الهوائي الرئيسي للأقمار الصناعية):",
                },
                text: {
                  en: "Integrated systems that combine multiple satellite and broadcast signals and distribute them over a single cabling network across your premises.",
                  ar: "أنظمة متكاملة تدمج إشارات متعددة للأقمار الصناعية والبث وتوزعها عبر شبكة كابلات واحدة في جميع أنحاء منشأتكم.",
                },
              },
              {
                label: {
                  en: "IPTV (Internet Protocol Television):",
                  ar: "IPTV (التلفزيون عبر بروتوكول الإنترنت):",
                },
                text: {
                  en: "Using your existing internet infrastructure, a wide range of TV channels and Video on Demand (VoD) services.",
                  ar: "باستخدام بنيتكم التحتية الحالية للإنترنت، نوفر مجموعة واسعة من القنوات التلفزيونية وخدمات الفيديو حسب الطلب (VoD).",
                },
              },
            ],
          },
        ],
      },
    ],
    scopeGroups: [],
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
