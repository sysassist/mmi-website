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
    overview: {
      en: "This category covers core structural and finishing materials for building sites, including cement, concrete blocks, bricks and steel bars. It also includes binding wire, nails and screws, waterproofing materials, and adhesives and sealants for everyday construction work.",
      ar: "تغطي هذه الفئة المواد الأساسية لأعمال البناء والتشطيب في المواقع، بما في ذلك الإسمنت والطابوق الخرساني والطوب وقضبان الحديد. كما تشمل سلك التربيط والمسامير والبراغي ومواد العزل المائي والمواد اللاصقة وموانع التسرب لأعمال الإنشاءات اليومية.",
    },
    image: "/assets/products-clean/hardware-building-materials.png",
    keyItems: [
      {
        title: { en: "Cement", ar: "الإسمنت" },
        description: {
          en: "Binding material used in concrete, mortar and plaster work.",
          ar: "مادة رابطة تُستخدم في أعمال الخرسانة والملاط واللياسة.",
        },
      },
      {
        title: { en: "Concrete blocks", ar: "الطابوق الخرساني" },
        description: {
          en: "Masonry units used for building interior and exterior walls.",
          ar: "وحدات بناء تُستخدم في تشييد الجدران الداخلية والخارجية.",
        },
      },
      {
        title: { en: "Bricks", ar: "الطوب" },
        description: {
          en: "Fired building units used for walls, partitions and structural facades.",
          ar: "وحدات بناء تُستخدم في تشييد الجدران والقواطع والواجهات.",
        },
      },
      {
        title: { en: "Steel bars", ar: "قضبان الحديد" },
        description: {
          en: "Reinforcement bars placed inside concrete to support structural loads.",
          ar: "قضبان تسليح تُوضع داخل الخرسانة لدعم الأحمال الإنشائية.",
        },
      },
      {
        title: { en: "Binding wire", ar: "سلك التربيط" },
        description: {
          en: "Used to tie steel bars firmly before concrete is poured.",
          ar: "يُستخدم لربط قضبان الحديد بإحكام قبل صب الخرسانة.",
        },
      },
      {
        title: { en: "Nails and screws", ar: "المسامير والبراغي" },
        description: {
          en: "Metal fasteners used to join wood, metal and site fixtures.",
          ar: "مثبتات معدنية تُستخدم لربط الأخشاب والمعادن وتجهيزات المواقع.",
        },
      },
      {
        title: { en: "Waterproofing materials", ar: "مواد العزل المائي" },
        description: {
          en: "Protective coatings and membranes that prevent water seepage in structures.",
          ar: "طلاءات وأغشية واقية تمنع تسرب المياه إلى المباني.",
        },
      },
      {
        title: { en: "Adhesives and sealants", ar: "المواد اللاصقة وموانع التسرب" },
        description: {
          en: "Compounds used to bond surfaces and seal construction joints.",
          ar: "مركبات تُستخدم لتثبيت الأسطح وإغلاق الفواصل الإنشائية.",
        },
      },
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
    overview: {
      en: "This category covers water distribution and drainage components for residential, commercial and site installations, including PVC, uPVC and PPR pipes, pipe fittings and valves. It also includes water tanks, pumps, taps and mixers, and sanitary fittings.",
      ar: "تغطي هذه الفئة مكونات إمدادات المياه والصرف الصحي للمباني السكنية والتجارية والمواقع، بما في ذلك أنابيب PVC وuPVC وPPR ووصلات الأنابيب والصمامات. كما تشمل خزانات المياه والمضخات والحنفيات والخلاطات والتجهيزات الصحية.",
    },
    image: "/assets/products-clean/plumbing-pipe-fittings.png",
    keyItems: [
      {
        title: { en: "PVC and uPVC pipes", ar: "أنابيب PVC وuPVC" },
        description: {
          en: "Plastic pipes used for cold water supply and building drainage lines.",
          ar: "أنابيب بلاستيكية تُستخدم لإمدادات المياه الباردة وخطوط الصرف.",
        },
      },
      {
        title: { en: "PPR pipes", ar: "أنابيب PPR" },
        description: {
          en: "Heat-fused pipes used for hot and cold potable water networks.",
          ar: "أنابيب تُركّب باللحام الحراري لشبكات المياه الساخنة والباردة.",
        },
      },
      {
        title: { en: "Pipe fittings", ar: "وصلات الأنابيب" },
        description: {
          en: "Elbows, tees and couplings used to connect and route pipework.",
          ar: "أكواع وتفريعات ووصلات لربط وتوجيه شبكات الأنابيب.",
        },
      },
      {
        title: { en: "Valves", ar: "الصمامات" },
        description: {
          en: "Control devices used to open, close or regulate water flow.",
          ar: "صمامات تُستخدم لفتح وإغلاق وتنظيم تدفق المياه في الخطوط.",
        },
      },
      {
        title: { en: "Water tanks", ar: "خزانات المياه" },
        description: {
          en: "Storage containers used for holding domestic and site water supplies.",
          ar: "خزانات لحفظ وتخزين مياه الاستخدام المنزلي ومواقع العمل.",
        },
      },
      {
        title: { en: "Pumps", ar: "المضخات" },
        description: {
          en: "Mechanical units used to circulate water and maintain line pressure.",
          ar: "وحدات تُستخدم لضخ المياه والحفاظ على ضغط الشبكة.",
        },
      },
      {
        title: { en: "Taps and mixers", ar: "الحنفيات والخلاطات" },
        description: {
          en: "Outlets used to control water flow and temperature at sinks.",
          ar: "صنابير وخلاطات للتحكم في تدفق المياه ودرجة حرارتها.",
        },
      },
      {
        title: { en: "Sanitary fittings", ar: "التجهيزات الصحية" },
        description: {
          en: "Washroom and kitchen plumbing fixtures for everyday building use.",
          ar: "تجهيزات السباكة للحمامات والمطابخ في المباني السكنية والتجارية.",
        },
      },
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
    overview: {
      en: "This category covers power distribution and installation materials, including cables and wires, circuit breakers, distribution boards, and switches and sockets. It also includes LED lighting, conduits, cable trays and insulation tape for indoor and outdoor wiring.",
      ar: "تغطي هذه الفئة مستلزمات توزيع الطاقة والتمديدات، بما في ذلك الكابلات والأسلاك والقواطع الكهربائية ولوحات التوزيع والمفاتيح والمقابس. كما تشمل إضاءة LED ومواسير التمديدات الكهربائية وحوامل الكابلات وشريط العزل الكهربائي.",
    },
    image: "/assets/products-clean/electrical-materials.png",
    keyItems: [
      {
        title: { en: "Cables and wires", ar: "الكابلات والأسلاك" },
        description: {
          en: "Conductors used to carry electrical power across buildings and sites.",
          ar: "موصلات كهربائية تُستخدم لنقل الطاقة عبر المباني والمواقع.",
        },
      },
      {
        title: { en: "Circuit breakers", ar: "القواطع الكهربائية" },
        description: {
          en: "Protective switches that interrupt electrical circuits during overloads or faults.",
          ar: "مفاتيح حماية تفصل الدوائر الكهربائية عند زيادة الحمل أو الأعطال.",
        },
      },
      {
        title: { en: "Distribution boards", ar: "لوحات التوزيع" },
        description: {
          en: "Enclosures that divide main electrical power into protected branch circuits.",
          ar: "لوحات تُقسّم الطاقة الكهربائية الرئيسية إلى دوائر فرعية محمية.",
        },
      },
      {
        title: { en: "Switches and sockets", ar: "المفاتيح والمقابس" },
        description: {
          en: "Wall-mounted controls and outlets for lighting and electrical appliances.",
          ar: "مفاتيح ومقابس جدارية للتحكم بالإضاءة وتشغيل الأجهزة الكهربائية.",
        },
      },
      {
        title: { en: "LED lighting", ar: "إضاءة LED" },
        description: {
          en: "Indoor and outdoor light fixtures for offices, warehouses and sites.",
          ar: "وحدات إضاءة داخلية وخارجية للمكاتب والمستودعات والمواقع.",
        },
      },
      {
        title: { en: "Conduits", ar: "مواسير التمديدات الكهربائية" },
        description: {
          en: "Protective tubing used to route and shield electrical wiring.",
          ar: "مواسير واقية تُستخدم لتمرير وحماية الأسلاك الكهربائية.",
        },
      },
      {
        title: { en: "Cable trays", ar: "حوامل الكابلات" },
        description: {
          en: "Support channels used to carry and organise overhead power cables.",
          ar: "مسارات معدنية تُستخدم لحمل وتنظيم الكابلات الكهربائية.",
        },
      },
      {
        title: { en: "Insulation tape", ar: "شريط العزل الكهربائي" },
        description: {
          en: "Adhesive tape used to wrap and insulate electrical wire joints.",
          ar: "شريط لاصق يُستخدم لتغليف وعزل وصلات الأسلاك الكهربائية.",
        },
      },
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
    overview: {
      en: "This category covers power and manual equipment for construction and maintenance work, including drill machines, grinders, cutting machines and hand tools. It also includes measuring tapes, spirit levels, ladders and tool kits for daily field tasks.",
      ar: "تغطي هذه الفئة المعدات الكهربائية واليدوية لأعمال البناء والصيانة، بما في ذلك المثاقب الكهربائية والجلاخات ومكائن القطع والأدوات اليدوية. كما تشمل أشرطة القياس وموازين التسوية والسلالم وأطقم العدد للأعمال الميدانية اليومية.",
    },
    image: "/assets/products-clean/construction-tools.png",
    keyItems: [
      {
        title: { en: "Drill machines", ar: "المثاقب الكهربائية" },
        description: {
          en: "Power tools used for drilling holes and driving fasteners into surfaces.",
          ar: "أدوات كهربائية لحفر الثقوب وتثبيت البراغي في مختلف الأسطح.",
        },
      },
      {
        title: { en: "Grinders", ar: "أجهزة الجلخ والقص (الجلاخات)" },
        description: {
          en: "Handheld power tools used for cutting, grinding and polishing metal or stone.",
          ar: "أدوات كهربائية لقص وجلخ وصقل المعادن والأحجار.",
        },
      },
      {
        title: { en: "Cutting machines", ar: "مكائن القطع" },
        description: {
          en: "Workshop and site machines used to cut wood, metal or tiles.",
          ar: "مكائن للورش والمواقع تُستخدم لقص الخشب والمعادن والبلاط.",
        },
      },
      {
        title: { en: "Hand tools", ar: "الأدوات اليدوية" },
        description: {
          en: "Hammers, wrenches, pliers and screwdrivers for daily site tasks.",
          ar: "مطارق ومفاتيح وزرديات ومفكات لأعمال الموقع اليومية.",
        },
      },
      {
        title: { en: "Measuring tapes", ar: "أشرطة القياس" },
        description: {
          en: "Retractable tapes used for checking lengths, widths and site dimensions.",
          ar: "أشرطة قياس مرنة لتحديد الأطوال والأبعاد في مواقع العمل.",
        },
      },
      {
        title: { en: "Spirit levels", ar: "موازين التسوية" },
        description: {
          en: "Alignment tools used to verify horizontal and vertical surface accuracy.",
          ar: "أدوات تُستخدم للتحقق من استقامة الأسطح الأفقية والرأسية.",
        },
      },
      {
        title: { en: "Ladders", ar: "السلالم" },
        description: {
          en: "Portable climbing equipment used to reach elevated work areas safely.",
          ar: "سلالم متنقلة تُستخدم للوصول إلى مناطق العمل المرتفعة.",
        },
      },
      {
        title: { en: "Tool kits", ar: "أطقم العدد" },
        description: {
          en: "Organised sets of essential tools for maintenance and field technicians.",
          ar: "أطقم متكاملة من العدد الأساسية لفرق الصيانة والفنيين.",
        },
      },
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
    overview: {
      en: "This category covers pipeline flow control and connection hardware, including gate valves, ball valves, globe valves, check valves and butterfly valves. It also includes flanges, gaskets and stud bolts for joining industrial and oilfield lines.",
      ar: "تغطي هذه الفئة مكونات التحكم بالتدفق ووصل خطوط الأنابيب، بما في ذلك صمامات البوابة والصمامات الكروية وصمامات Globe وصمامات عدم الرجوع وصمامات الفراشة. كما تشمل الفلنجات والحشوات ومسامير الربط.",
    },
    image: "/assets/products-clean/oilfield-valves-flanges.png",
    keyItems: [
      {
        title: { en: "Gate valves", ar: "صمامات البوابة" },
        description: {
          en: "Isolation valves used to fully open or shut off pipeline flow.",
          ar: "صمامات عزل تُستخدم لفتح أو إغلاق التدفق في خطوط الأنابيب بالكامل.",
        },
      },
      {
        title: { en: "Ball valves", ar: "الصمامات الكروية" },
        description: {
          en: "Quarter-turn valves used for quick shutoff in fluid and gas lines.",
          ar: "صمامات ربع دورة تُستخدم للإغلاق السريع في خطوط السوائل والغاز.",
        },
      },
      {
        title: { en: "Globe valves", ar: "صمامات الكرة الأرضية (Globe)" },
        description: {
          en: "Linear-motion valves used to throttle and regulate flow inside pipelines.",
          ar: "صمامات تُستخدم لتنظيم وتقييد معدل التدفق داخل خطوط الأنابيب.",
        },
      },
      {
        title: { en: "Check valves", ar: "صمامات عدم الرجوع" },
        description: {
          en: "One-way valves that prevent fluid from flowing backward in lines.",
          ar: "صمامات أحادية الاتجاه تمنع ارتداد السوائل إلى الخلف في الأنابيب.",
        },
      },
      {
        title: { en: "Butterfly valves", ar: "صمامات الفراشة" },
        description: {
          en: "Compact disc valves used for isolating or regulating flow in pipelines.",
          ar: "صمامات قرصية مدمجة لعزل أو تنظيم التدفق في خطوط الأنابيب.",
        },
      },
      {
        title: { en: "Flanges", ar: "الفلنجات" },
        description: {
          en: "Bolted metal rings used to join pipes, valves and equipment.",
          ar: "حلقات معدنية تُربط بالمسامير لوصل الأنابيب والصمامات والمعدات.",
        },
      },
      {
        title: { en: "Gaskets", ar: "الحشوات (Gaskets)" },
        description: {
          en: "Sealing rings placed between flange faces to prevent pipeline leaks.",
          ar: "حلقات مانعة للتسرب تُوضع بين الفلنجات لإحكام الوصلات.",
        },
      },
      {
        title: { en: "Stud bolts", ar: "مسامير الربط (Stud bolts)" },
        description: {
          en: "Threaded fasteners used with nuts to clamp bolted flange joints.",
          ar: "مسامير ملولبة تُستخدم مع الصواميل لشد وصلات الفلنجات.",
        },
      },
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
    overview: {
      en: "This category covers machinery and utility equipment for workshops and plants, including air compressors, water pumps, submersible pumps and electric motors. It also includes generators, welding machines, pressure gauges and industrial hoses.",
      ar: "تغطي هذه الفئة الآلات ومعدات التشغيل للورش والمصانع، بما في ذلك ضواغط الهواء ومضخات المياه والمضخات الغاطسة والمحركات الكهربائية. كما تشمل المولدات الكهربائية ومكائن اللحام ومقاييس الضغط والخراطيم الصناعية.",
    },
    image: "/assets/products-clean/industrial-equipment.png",
    keyItems: [
      {
        title: { en: "Air compressors", ar: "ضواغط الهواء" },
        description: {
          en: "Machines that supply pressurised air for pneumatic tools and workshop tasks.",
          ar: "معدات توفر الهواء المضغوط لتشغيل الأدوات الهوائية وأعمال الورش.",
        },
      },
      {
        title: { en: "Water pumps", ar: "مضخات المياه" },
        description: {
          en: "Surface pumps used for transferring water across plants and work sites.",
          ar: "مضخات سطحية تُستخدم لنقل المياه في المصانع ومواقع العمل.",
        },
      },
      {
        title: { en: "Submersible pumps", ar: "المضخات الغاطسة" },
        description: {
          en: "Sealed pumps placed underwater for dewatering pits, sumps and wells.",
          ar: "مضخات محكمة الإغلاق تعمل تحت الماء لسحب المياه من الآبار والحفر.",
        },
      },
      {
        title: { en: "Electric motors", ar: "المحركات الكهربائية" },
        description: {
          en: "Drive units used to power fans, pumps, conveyors and workshop machinery.",
          ar: "وحدات تشغيل كهربائية لتحريك المراوح والمضخات وآلات الورش.",
        },
      },
      {
        title: { en: "Generators", ar: "المولدات الكهربائية" },
        description: {
          en: "Power units used to supply electricity at remote or backup sites.",
          ar: "وحدات توليد كهرباء لتزويد المواقع بالطاقة الاحتياطية أو الميدانية.",
        },
      },
      {
        title: { en: "Welding machines", ar: "مكائن اللحام" },
        description: {
          en: "Equipment used to join metal parts during fabrication and repair work.",
          ar: "أجهزة تُستخدم للحام الأجزاء المعدنية في أعمال التصنيع والصيانة.",
        },
      },
      {
        title: { en: "Pressure gauges", ar: "مقاييس الضغط" },
        description: {
          en: "Instruments used to monitor air, gas or liquid pressure in systems.",
          ar: "أجهزة قياس لمراقبة ضغط الهواء أو الغاز أو السوائل في الأنظمة.",
        },
      },
      {
        title: { en: "Hoses", ar: "الخراطيم الصناعية" },
        description: {
          en: "Flexible tubes used to convey air, water or industrial fluids.",
          ar: "خراطيم مرنة تُستخدم لنقل الهواء أو المياه أو السوائل الصناعية.",
        },
      },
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
    overview: {
      en: "This category covers cooling and air distribution equipment, including split air conditioners, ducting, grilles and diffusers, and thermostats. It also includes exhaust fans, copper pipes, insulation materials and air filters.",
      ar: "تغطي هذه الفئة معدات التبريد وتوزيع الهواء، بما في ذلك مكيفات السبليت ومجاري الهواء وشبكات وموزعات الهواء ومنظمات الحرارة. كما تشمل مراوح الشفط والتهوية والأنابيب النحاسية ومواد العزل الحراري والفلاتر.",
    },
    image: "/assets/products-clean/hvac.png",
    keyItems: [
      {
        title: { en: "Split air conditioners", ar: "مكيفات السبليت" },
        description: {
          en: "Indoor and outdoor cooling units for rooms, offices and shops.",
          ar: "وحدات تبريد داخلية وخارجية للغرف والمكاتب والمحلات.",
        },
      },
      {
        title: { en: "Ducting", ar: "مجاري الهواء" },
        description: {
          en: "Air passages used to distribute conditioned air throughout a building.",
          ar: "قنوات تُستخدم لتوزيع الهواء المكيّف في أنحاء المبنى.",
        },
      },
      {
        title: { en: "Grilles and diffusers", ar: "شبكات وموزعات الهواء" },
        description: {
          en: "Wall and ceiling vents that direct conditioned air into rooms.",
          ar: "فتحات جدارية وسقفية لتوجيه الهواء المكيّف داخل الغرف.",
        },
      },
      {
        title: { en: "Thermostats", ar: "منظمات الحرارة" },
        description: {
          en: "Control devices used to set and maintain indoor room temperatures.",
          ar: "أجهزة تحكم لضبط درجات الحرارة الداخلية والحفاظ عليها.",
        },
      },
      {
        title: { en: "Exhaust fans", ar: "مراوح الشفط والتهوية" },
        description: {
          en: "Ventilation fans used to remove stale air, heat and odours.",
          ar: "مراوح تهوية لطرد الهواء الساخن والروائح والرطوبة من الأماكن المغلقة.",
        },
      },
      {
        title: { en: "Copper pipes", ar: "الأنابيب النحاسية" },
        description: {
          en: "Tubing used to carry refrigerant between indoor and outdoor cooling units.",
          ar: "أنابيب نحاسية لنقل غاز التبريد بين الوحدات الداخلية والخارجية.",
        },
      },
      {
        title: { en: "Insulation materials", ar: "مواد العزل الحراري" },
        description: {
          en: "Wraps and boards that reduce heat gain along ducts and pipes.",
          ar: "مواد عزل تقلل فقدان البرودة عبر مجاري الهواء والأنابيب.",
        },
      },
      {
        title: { en: "Filters", ar: "الفلاتر" },
        description: {
          en: "Air-cleaning elements that trap dust inside ventilation and cooling units.",
          ar: "مرشحات لتنقية الهواء وحجز الغبار داخل أنظمة التكييف والتهوية.",
        },
      },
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
    overview: {
      en: "This category covers personal protective gear for work sites and facilities, including safety helmets, high-visibility vests, safety gloves and safety shoes. It also includes safety goggles, ear protection, face masks and safety harnesses.",
      ar: "تغطي هذه الفئة معدات الحماية الشخصية لمواقع العمل والمنشآت، بما في ذلك خوذات السلامة والسترات العاكسة وقفازات السلامة وأحذية السلامة. كما تشمل نظارات السلامة ووسائل حماية السمع والكمامات وأحزمة السلامة.",
    },
    image: "/assets/products-clean/safety-equipment.png",
    keyItems: [
      {
        title: { en: "Safety helmets", ar: "خوذات السلامة" },
        description: {
          en: "Head protection worn on construction sites and in industrial facilities.",
          ar: "خوذات لحماية الرأس في مواقع البناء والمنشآت الصناعية.",
        },
      },
      {
        title: { en: "High-visibility vests", ar: "السترات العاكسة" },
        description: {
          en: "Reflective garments that keep workers clearly visible in busy areas.",
          ar: "سترات عاكسة تُبقي العاملين مرئيين بوضوح في مناطق العمل.",
        },
      },
      {
        title: { en: "Safety gloves", ar: "قفازات السلامة" },
        description: {
          en: "Protective handwear used when handling rough, sharp or hot materials.",
          ar: "قفازات واقية لحماية اليدين عند التعامل مع المواد الخشنة أو الحادة.",
        },
      },
      {
        title: { en: "Safety shoes", ar: "أحذية السلامة" },
        description: {
          en: "Work footwear designed to protect feet against impacts and slips.",
          ar: "أحذية عمل مصممة لحماية القدمين من الصدمات والانزلاق.",
        },
      },
      {
        title: { en: "Safety goggles", ar: "نظارات السلامة" },
        description: {
          en: "Protective eyewear that shields eyes from dust, debris and splashes.",
          ar: "نظارات واقية لحماية العينين من الغبار والشظايا وتناثر السوائل.",
        },
      },
      {
        title: { en: "Ear protection", ar: "وسائل حماية السمع" },
        description: {
          en: "Earmuffs and earplugs worn to reduce noise exposure in loud zones.",
          ar: "واقيات وسدادات أذن لتقليل الضوضاء في بيئات العمل الصاخبة.",
        },
      },
      {
        title: { en: "Face masks", ar: "أقنعة وكمامات الوجه" },
        description: {
          en: "Masks worn to filter airborne dust and particles during site work.",
          ar: "كمامات تُستخدم لتنقية الهواء من الغبار والجسيمات أثناء العمل.",
        },
      },
      {
        title: { en: "Safety harnesses", ar: "أحزمة السلامة" },
        description: {
          en: "Body straps worn as fall-arrest gear when working at height.",
          ar: "أحزمة أمان تُرتدى للحماية من السقوط عند العمل في المرتفعات.",
        },
      },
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
    overview: {
      en: "This category covers office, networking and security hardware, including computers, printers, storage devices and networking equipment. It also includes CCTV cameras, access control and time attendance devices, video intercoms and video conferencing equipment.",
      ar: "تغطي هذه الفئة أجهزة المكاتب والشبكات والأمان، بما في ذلك الحواسيب والطابعات وأجهزة التخزين ومعدات الشبكات. كما تشمل كاميرات المراقبة وأجهزة التحكم بالدخول والحضور والانصراف وأجهزة الإنتركوم المرئي ومعدات الاجتماعات المرئية.",
    },
    image: "/assets/products-clean/it-products.png",
    keyItems: [
      {
        title: { en: "Computers", ar: "الحواسيب" },
        description: {
          en: "Desktops and laptops used for daily office and business operations.",
          ar: "أجهزة حاسوب مكتبية ومحمولة للأعمال المكتبية والتشغيلية اليومية.",
        },
      },
      {
        title: { en: "Printers", ar: "الطابعات" },
        description: {
          en: "Office devices used for printing, scanning and copying documents.",
          ar: "أجهزة مكتبية لطباعة المستندات ومسحها ضوئياً ونسخها.",
        },
      },
      {
        title: { en: "Storage devices", ar: "أجهزة التخزين" },
        description: {
          en: "Drives and storage units used for saving and backing up business data.",
          ar: "أقراص ووحدات تخزين لحفظ بيانات الأعمال وعمل النسخ الاحتياطية.",
        },
      },
      {
        title: { en: "Networking equipment", ar: "معدات الشبكات" },
        description: {
          en: "Routers, switches and access points that connect office and site devices.",
          ar: "موجهات ومبدلات ونقاط اتصال لربط أجهزة المكاتب والمواقع.",
        },
      },
      {
        title: { en: "CCTV cameras", ar: "كاميرات المراقبة" },
        description: {
          en: "Security cameras used for visual monitoring of commercial and site premises.",
          ar: "كاميرات أمان تُستخدم للمراقبة المرئية للمنشآت والمواقع.",
        },
      },
      {
        title: {
          en: "Access control and time attendance devices",
          ar: "أجهزة التحكم بالدخول والحضور والانصراف",
        },
        description: {
          en: "Terminals used to manage door entry and record staff attendance.",
          ar: "أجهزة لإدارة صلاحيات الدخول وتسجيل حضور وانصراف الموظفين.",
        },
      },
      {
        title: { en: "Video intercoms", ar: "أجهزة الاتصال المرئي (الإنتركوم)" },
        description: {
          en: "Door entry units enabling audio and video verification of visitors.",
          ar: "وحدات اتصال عند المداخل تتيح التحقق الصوتي والمرئي من الزوار.",
        },
      },
      {
        title: { en: "Video conferencing equipment", ar: "معدات الاجتماعات المرئية" },
        description: {
          en: "Cameras, microphones and speakerbars used in meeting rooms for remote calls.",
          ar: "كاميرات وميكروفونات وسماعات لغرف الاجتماعات والمكالمات المرئية.",
        },
      },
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
    overview: {
      en: "This category covers everyday cooking and kitchen items, including cookware sets, pressure cookers, microwave ovens and kettles. It also includes toasters, blenders, air fryers and replacement spare parts.",
      ar: "تغطي هذه الفئة مستلزمات الطهي والمطبخ اليومية، بما في ذلك أطقم أواني الطهي وقدور الضغط وأفران الميكروويف والغلايات الكهربائية. كما تشمل محامص الخبز والخلاطات والقلايات الهوائية وقطع الغيار.",
    },
    image: "/assets/products-clean/kitchen-products.png",
    keyItems: [
      {
        title: { en: "Cookware sets", ar: "أطقم أواني الطهي" },
        description: {
          en: "Pots and pans used for everyday cooking in homes and kitchens.",
          ar: "قدور ومقالي تُستخدم لأعمال الطهي اليومية في المنازل والمطابخ.",
        },
      },
      {
        title: { en: "Pressure cookers", ar: "قدور الضغط" },
        description: {
          en: "Sealed cooking pots that prepare meals faster using steam pressure.",
          ar: "قدور محكمة الإغلاق لطهي الطعام بسرعة باستخدام ضغط البخار.",
        },
      },
      {
        title: { en: "Microwave ovens", ar: "أفران الميكروويف" },
        description: {
          en: "Countertop appliances used for quickly heating and defrosting food.",
          ar: "أجهزة مطبخ لتسخين الطعام وإذابة التجميد بسرعة.",
        },
      },
      {
        title: { en: "Kettles", ar: "الغلايات الكهربائية" },
        description: {
          en: "Electric jugs used for boiling water quickly in kitchens and pantries.",
          ar: "غلايات كهربائية لغلي الماء بسرعة في المطابخ والمكاتب.",
        },
      },
      {
        title: { en: "Toasters", ar: "محامص الخبز" },
        description: {
          en: "Compact kitchen appliances used for toasting bread slices evenly.",
          ar: "أجهزة مطبخ صغيرة لتحميص شرائح الخبز.",
        },
      },
      {
        title: { en: "Blenders", ar: "الخلاطات" },
        description: {
          en: "Electric appliances used for mixing drinks, sauces and food ingredients.",
          ar: "أجهزة كهربائية لخلط المشروبات والصلصات ومكونات الطعام.",
        },
      },
      {
        title: { en: "Air fryers", ar: "القلايات الهوائية" },
        description: {
          en: "Countertop cookers that circulate hot air to crisp and cook food.",
          ar: "أجهزة طهي تستخدم تدوير الهواء الساخن لتحمير وطهي الطعام.",
        },
      },
      {
        title: { en: "Spare parts", ar: "قطع الغيار" },
        description: {
          en: "Replacement handles, seals, valves and components for kitchen appliances.",
          ar: "مقابض وحشوات وصمامات وقطع بديلة لأجهزة وأواني المطبخ.",
        },
      },
    ],
  },
];
