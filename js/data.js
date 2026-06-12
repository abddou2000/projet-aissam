// Shared client-side real estate listings database
// Rates relative to MAD (1 MAD = X EUR / USD)
const EXCHANGE_RATES = {
  MAD: 1,
  EUR: 0.092, // 1 MAD ≈ 0.092 EUR (1 EUR ≈ 10.8 MAD)
  USD: 0.100  // 1 MAD ≈ 0.10 USD (1 USD ≈ 10 MAD)
};

const PROPERTIES = [
  {
    id: "riad-murmures",
    type: "sale", // sale | rent
    category: {
      fr: "Riad d'Exception",
      en: "Exceptional Riad",
      ar: "رياض استثنائي"
    },
    title: {
      fr: "Riad des Murmures Éternels",
      en: "Riad of Eternal Whispers",
      ar: "رياض الهمسات الأبدية"
    },
    shortDescription: {
      fr: "Demeure d'exception de 450m² au cœur de la Médina de Marrakech. 6 suites, piscine chauffée, hammam & spa.",
      en: "Exceptional 450sqm property in the heart of Marrakech Medina. 6 suites, heated pool, hammam & spa.",
      ar: "منزل استثنائي بمساحة 450 متر مربع في قلب المدينة العتيقة بمراكش. 6 أجنحة، مسبح مدفأ، حمام وسبا."
    },
    description: {
      fr: "Situé dans l'un des quartiers les plus prisés de la Médina de Marrakech, le Riad des Murmures Éternels est une célébration de l'architecture traditionnelle marocaine fusionnée avec le raffinement du design contemporain. Entièrement rénové en 2023, cette propriété offre un cadre de vie exceptionnel, où chaque détail a été pensé pour le confort et l'esthétique.<br><br>Le vaste patio central, cœur battant de la demeure, accueille une piscine chauffée aux reflets émeraude, entourée de colonnades sculptées à la main. Les six suites spacieuses disposent toutes de salles de bains privatives en tadelakt et de finitions en laiton brossé.",
      en: "Located in one of the most sought-after districts of the Marrakech Medina, the Riad of Eternal Whispers is a celebration of traditional Moroccan architecture fused with the refinement of contemporary design. Entirely renovated in 2023, this property offers an exceptional living environment, where every detail has been thought of for comfort and aesthetics.<br><br>The vast central patio, the beating heart of the residence, houses a heated pool with emerald reflections, surrounded by hand-carved colonnades. The six spacious suites all feature private en-suite tadelakt bathrooms and brushed brass finishes.",
      ar: "يقع رياض الهمسات الأبدية في أحد أكثر الأحياء المرغوبة في المدينة العتيقة بمراكش، وهو احتفاء بالهندسة المعمارية المغربية التقليدية الممزوجة بجمال التصميم المعاصر. تم تجديد هذه الملكية بالكامل في عام 2023، وهي توفر إطار عيش استثنائي حيث تم التفكير في كل التفاصيل من أجل الراحة والجمال.<br><br>يضم الفناء المركزي الشاسع، قلب المنزل النابض، مسبحاً مدفأً بظلال زمردية محاطاً بأعمدة منحوتة يدوياً. تحتوي الأجنحة الستة الفسيحة على حمامات خاصة من التادلاكت وتفاصيل من النحاس المصقول."
    },
    priceMAD: 12500000,
    beds: 6,
    baths: 6,
    surface: 450,
    locationName: {
      fr: "Mouassine, Médina",
      en: "Mouassine, Medina",
      ar: "المواسين، المدينة العتيقة"
    },
    coordinates: [31.6315, -7.9922],
    status: {
      fr: "Titre Foncier",
      en: "Registered Title",
      ar: "رسم عقاري (محفظ)"
    },
    foreignerEligible: true,
    virtualTourUrl: "#",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCPwLNIeP-btd-hLfYEzQgi8fm-UOgt4eURpLZl_9PtTdTpefKW1Zi6QVtxMEBI6zu2WCDpqMiBWO6VjMd7VfeDmoXpJTRVnxH6BDlpSBX_Ryf0xlRntGb0k-qkm8GQ4iPo3qIyInKF9MX3ANmK7uNAFGYpEOHCJLW0F9A5RIk4sKHQtpzt_Elv41PtFhFy8soLX82b03mc8y4CEzbaKQGVAa6bT1V3Hd8EBfL9u3BK6lrtUxJGI9fpkOpcvXe3JOzUc6sgWyEi3spS",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC8KrT9NcTfrYVCyyPhWt7OZhWV9LEIGLhuUUjLcWaj_otlL-XePnXROtJ4i8ATyqaVp87_XGvan9U4MxkFBUq2H_JP_geShuh9XH2kRk_26AGzS0wgXSOxqbTm9jKZdt2-67w9d6M1xr8vhkbh4I-LzLu4p05NElVSBzAjqMNa4y092ACOtY1jyyQbPs1COQCudzjbH7F6zJtP666EgiFy_D8adDTPjoXE2kpxReYjGPYa7tqurMVGOi11bHL7updpqgX83dm78PSf",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDOhVhcTTkO6VgwYbtKAaIrilyTak_kEQJhnff6Dc-xyZPbAOFvhthYY9DJVoFsuBw5k4F6MwVsE0pRnQK0L1ZdI-ZgEutzbjq6JNtRPtp-aAaITit_BhTB7O_Fepn4pag3MCzoD3Eve5VU-1c7yN3xjp8l62U1PSqm6HPuVLrMu9ewhyWkFmDhM8mPRr07rzKA8UWzmjHu-A-K3jX2YMeADgqFFufSjMW_xezFvKNV9nOsT7B3Jhml-iRxikxUbcf2h8uCOJSOrGci"
    ],
    amenities: [
      { id: "spa", icon: "spa", name: { fr: "Hammam & Spa", en: "Hammam & Spa", ar: "حمام وسبا" } },
      { id: "terrace", icon: "deck", name: { fr: "Terrasse vue Atlas", en: "Atlas View Terrace", ar: "شرفة بإطلالة على الأطلس" } },
      { id: "ac", icon: "ac_unit", name: { fr: "Climatisation gainée", en: "Ducted AC", ar: "تكييف مركزي" } },
      { id: "fireplace", icon: "fireplace", name: { fr: "Cheminées", en: "Fireplaces", ar: "مدافئ" } },
      { id: "security", icon: "security", name: { fr: "Sécurité 24/7", en: "24/7 Security", ar: "حراسة 24/7" } },
      { id: "wifi", icon: "wifi", name: { fr: "Fibre Optique", en: "Fibre Internet", ar: "ألياف بصرية" } }
    ]
  },
  {
    id: "palais-roses",
    type: "sale",
    category: {
      fr: "Riad Traditionnel",
      en: "Traditional Riad",
      ar: "رياض تقليدي"
    },
    title: {
      fr: "Le Palais des Roses",
      en: "The Rose Palace",
      ar: "قصر الورود"
    },
    shortDescription: {
      fr: "Splendide riad historique de 380m² rénové. Patio arboré avec fontaine centrale, 5 suites spacieuses.",
      en: "Splendid historical 380sqm renovated riad. Tree-lined patio with central fountain, 5 spacious suites.",
      ar: "رياض تاريخي رائع بمساحة 380 متر مربع مجدد. فناء مشجر مع نافورة مركزية و 5 أجنحة فسيحة."
    },
    description: {
      fr: "Un havre de paix intemporel situé dans le quartier historique de Kennaria, à quelques pas de la célèbre place Jemaa El Fna. Le Palais des Roses se distingue par son superbe patio agrémenté de rosiers odorants et d'une fontaine en marbre sculpté. Les plâtres ciselés et les plafonds en bois de cèdre peint (Zouak) témoignent de l'excellence de l'artisanat marocain.",
      en: "A timeless haven of peace located in the historic district of Kennaria, a few steps from the famous Jemaa El Fna square. The Rose Palace is distinguished by its superb patio decorated with fragrant rose bushes and a carved marble fountain. The chiseled plasterwork and painted cedar wood ceilings (Zouak) reflect the excellence of Moroccan craftsmanship.",
      ar: "واحة سلام خالدة تقع في حي القنارية التاريخي، على بعد خطوات قليلة من ساحة جامع الفناء الشهيرة. يتميز قصر الورود بفنائه الرائع المزين بـشجيرات الورد العطرة ونافورة من الرخام المنحوت. تشهد الجبسيات المنقوشة والأسقف المصنوعة من خشب الأرز الملون (الزواق) على تميز الحرفية المغربية."
    },
    priceMAD: 8900000,
    beds: 5,
    baths: 5,
    surface: 380,
    locationName: {
      fr: "Kennaria, Médina",
      en: "Kennaria, Medina",
      ar: "القنارية، المدينة العتيقة"
    },
    coordinates: [31.6272, -7.9875],
    status: {
      fr: "Titre Foncier",
      en: "Registered Title",
      ar: "رسم عقاري (محفظ)"
    },
    foreignerEligible: true,
    virtualTourUrl: "#",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBmTQ3LAZm1SpPE072UUffdDp8xdxPDmSrtk1KMfCNhIMbPXeZqrPabx2pSPG0i2-2aXK6LRFiLLBTYD143uDkefc3V0VDW2TS_sIT9iKq5kQ3nYlmLJZrTpBc0_9xx2Nblz-H7x4xYN3d5O5XzosqeR7jl19_vkNsGCDHrCHubf9_7mJW8xememYzyBTSt29G1k9LjWF29lFPmHfvn-NXtiEVmDxVaciq0k2KOjuI8kZA5TnKIAQunHxIY-i5KcF5Yl3Wz_0jxmg5O"
    ],
    amenities: [
      { id: "garden", icon: "park", name: { fr: "Patio Arboré", en: "Garden Patio", ar: "فناء مشجر" } },
      { id: "pool", icon: "pool", name: { fr: "Bassin de Patio", en: "Patio Plunge Pool", ar: "حوض فناء" } },
      { id: "terrace", icon: "deck", name: { fr: "Solarium", en: "Solarium Roof", ar: "سطح مشمس" } },
      { id: "fireplace", icon: "fireplace", name: { fr: "Cheminée", en: "Fireplace", ar: "مدفأة" } },
      { id: "wifi", icon: "wifi", name: { fr: "Fibre", en: "Fibre Internet", ar: "ألياف بصرية" } }
    ]
  },
  {
    id: "villa-palmiers",
    type: "sale",
    category: {
      fr: "Villa de Prestige",
      en: "Prestige Villa",
      ar: "فيلا فاخرة"
    },
    title: {
      fr: "Villa des Palmiers",
      en: "Palm Villa",
      ar: "فيلا النخيل"
    },
    shortDescription: {
      fr: "Propriété de prestige de 850m² habitables sur un parc arboré de 5000m² à la Palmeraie. 5 suites, piscine de 20m.",
      en: "Prestigious 850sqm villa set in a 5,000sqm landscaped park in Palmeraie. 5 suites, 20m pool.",
      ar: "ملكية فاخرة بمساحة 850 متر مربع مبنية على حديقة مشجرة بمساحة 5000 متر مربع بالنخيل. 5 أجنحة، مسبح 20 متر."
    },
    description: {
      fr: "Située dans l'enclave résidentielle la plus exclusive de la Palmeraie de Marrakech, la Villa des Palmiers incarne l'alliance parfaite du luxe contemporain et de l'élégance mauresque. Implantée au milieu de palmiers centenaires et d'oliviers, elle dispose d'une piscine chauffée de 20 mètres, d'une grande réception avec triple salon, d'un espace bien-être privé, et de finitions haut de gamme (marbre, zelliges haut de gamme, ferronnerie d'art).",
      en: "Located in the most exclusive residential enclave of the Marrakech Palmeraie, the Palm Villa embodies the perfect alliance of contemporary luxury and Moorish elegance. Nestled among ancient palms and olive trees, it features a 20-meter heated pool, a grand reception area with triple living room, a private wellness spa, and top-tier finishes (marble, high-end zellige, custom metalwork).",
      ar: "تقع فيلا النخيل في المنطقة السكنية الأكثر تميزاً في منطقة النخيل بمراكش، وتجسد المزيج المثالي بين الفخامة المعاصرة والأناقة الموريسكية. تقع وسط أشجار النخيل والزيتون التي يبلغ عمرها قروناً، وتتميز بمسبح مدفأ بطول 20 متراً، ومنطقة استقبال كبيرة مع صالون ثلاثي، وسبا خاص للعافية، وتشطيبات راقية (رخام، زليج فاخر، حدادة فنية)."
    },
    priceMAD: 15200000,
    beds: 5,
    baths: 6,
    surface: 850,
    locationName: {
      fr: "Palmeraie, Marrakech",
      en: "Palmeraie, Marrakech",
      ar: "النخيل، مراكش"
    },
    coordinates: [31.6685, -7.9654],
    status: {
      fr: "Titre Foncier + VNA",
      en: "Title + VNA approved",
      ar: "رسم عقاري + رخصة الاستثناء (VNA)"
    },
    foreignerEligible: true, // Non-residents can buy since it has VNA or is in urban zone
    virtualTourUrl: "#",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAaMggQuQhIPXtYu8PkoZWKir2-ycaRlC5M2jZ0nfYt34YXby6xhxYZFVg2YhYsVKeCm26a_eChT3U2mIzW7lHVHSmaWmU2NHdtcBd-UIrGktNGgrjEKJLFH_-fTUFJvNIycOVJv2VecD5x4jusTn31SxeTTcKcpcfTiU02Jn4NPy7YMZUvBFjTXgDsZcabCqJU2mD9HLn8fgB6KZSHcGuIOn89wyTc9JDLzz5TRZyurWCJ-PimiVjOtYPFkxiQ-gMKLEwl5rLpb8G7",
      "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf"
    ],
    amenities: [
      { id: "pool", icon: "pool", name: { fr: "Piscine 20m", en: "20m Swimming Pool", ar: "مسبح 20 متر" } },
      { id: "park", icon: "park", name: { fr: "Parc 5000m²", en: "5,000sqm Park", ar: "حديقة 5000 م²" } },
      { id: "spa", icon: "spa", name: { fr: "Espace Bien-être", en: "Wellness Area", ar: "منطقة عافية" } },
      { id: "garage", icon: "garage", name: { fr: "Garage 3 Voitures", en: "3-Car Garage", ar: "مرآب 3 سيارات" } },
      { id: "security", icon: "security", name: { fr: "Domotique & Sécurité", en: "Smart Home Security", ar: "نظام أمان ذكي" } }
    ]
  },
  {
    id: "riad-atlas",
    type: "sale",
    category: {
      fr: "Riad Chic",
      en: "Chic Riad",
      ar: "رياض أنيق"
    },
    title: {
      fr: "Riad de l'Atlas",
      en: "Atlas View Riad",
      ar: "رياض الأطلس"
    },
    shortDescription: {
      fr: "Riad contemporain épuré de 420m² dans le quartier royal de la Kasbah. Terrasse panoramique sur l'Atlas.",
      en: "Sleek contemporary 420sqm riad in the royal Kasbah district. Panoramic rooftop facing the Atlas.",
      ar: "رياض معاصر أنيق بمساحة 420 متر مربع في حي القصبة الملكي. شرفة بانورامية تطل على الأطلس."
    },
    description: {
      fr: "Un joyau de sérénité au design minimaliste et bohème chic, niché dans le quartier historique et ultra-sécurisé de la Kasbah. Ce riad dispose d'un grand patio lumineux avec bassin en marbre blanc, de six suites spacieuses drapées de tons crème et ocre, et d'une superbe terrasse avec bar, cuisine d'été et un bain à remous chauffé faisant face aux sommets enneigés de l'Atlas.",
      en: "A haven of serenity with minimalist and bohemian chic design, nestled in the historic and highly secure Kasbah district. This riad features a large, luminous patio with a white marble plunge pool, six spacious suites draped in cream and ochre tones, and a superb terrace with a bar, summer kitchen, and a heated hot tub facing the snow-capped peaks of the Atlas Mountains.",
      ar: "جوهرة من السكينة بتصميم بسيط وأنيق، تقع في حي القصبة التاريخي والآمن للغاية. يتميز هذا الرياض بفناء واسع ومشرق مع حوض من الرخام الأبيض، وستة أجنحة فسيحة بألوان كريمية وترابية، وشرفة رائعة مع بار ومطبخ صيفي وحوض استحمام ساخن مدفأ يواجه قمم جبال الأطلس المغطاة بالثلوج."
    },
    priceMAD: 10500000,
    beds: 6,
    baths: 6,
    surface: 420,
    locationName: {
      fr: "Kasbah, Médina",
      en: "Kasbah, Medina",
      ar: "القصبة، المدينة العتيقة"
    },
    coordinates: [31.6162, -7.9892],
    status: {
      fr: "Titre Foncier",
      en: "Registered Title",
      ar: "رسم عقاري (محفظ)"
    },
    foreignerEligible: true,
    virtualTourUrl: "#",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC-NAfsA12QVOfBancSRSFzvMJOkDDtvfgWeSi50pu9ykDnVl0Ak5o7eCpMbMcr3XomSNdXx8uY4IdFvOYhsYZbs7unx_yy9gtnAfJJkZQZ_kLMr-9u6XCoH0hh9JAsFHxewJ3YwYwlphqO66GdjH9gFgZxhxMTK8PbamV5pGJ1Sh8RIUEoTxkYhPnsc6gI_PIhWKYcr2jdqWnY7QMEoKKZXLirYHzi6cljrhJFkDw7eHsRtLbJLLxtPFMpmkaZBcH4pup4Y2J6b",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb"
    ],
    amenities: [
      { id: "pool", icon: "pool", name: { fr: "Bassin Chauffé", en: "Heated Plunge Pool", ar: "حوض سباحة مدفأ" } },
      { id: "jacuzzi", icon: "hot_tub", name: { fr: "Jacuzzi de toit", en: "Rooftop Hot Tub", ar: "جاكوزي على السطح" } },
      { id: "terrace", icon: "deck", name: { fr: "Terrasse Vue Atlas", en: "Atlas View Roof", ar: "شرفة بإطلالة على الأطلس" } },
      { id: "wifi", icon: "wifi", name: { fr: "Fibre", en: "Fibre Internet", ar: "ألياف بصرية" } }
    ]
  },
  {
    id: "apt-gueliz",
    type: "sale",
    category: {
      fr: "Appartement Moderne",
      en: "Modern Apartment",
      ar: "شقة حديثة"
    },
    title: {
      fr: "Appartement Chic Guéliz",
      en: "Chic Guéliz Apartment",
      ar: "شقة أنيقة بجيليز"
    },
    shortDescription: {
      fr: "Bel appartement de 110m² avec terrasse dans une résidence haut de gamme à Guéliz. 2 chambres, domotique.",
      en: "Beautiful 110sqm apartment with terrace in a luxury residence in Guéliz. 2 bedrooms, smart home.",
      ar: "شقة جميلة بمساحة 110 متر مربع مع شرفة في إقامة فاخرة بجيليز. غرفتان نوم، نظام أتمتة منزلي."
    },
    description: {
      fr: "Situé au cœur de Guéliz, le quartier moderne et animé de Marrakech, cet appartement de prestige offre un style de vie urbain d'exception. Logé dans une résidence récente avec service de conciergerie et piscine sur le toit, l'appartement dispose d'un séjour lumineux ouvert sur une terrasse dinable, de deux suites parentales avec dressings et de finitions soignées en chêne et marbre noir. Entièrement équipé en domotique de pointe.",
      en: "Located in the heart of Guéliz, Marrakech's lively modern district, this prestigious apartment offers an exceptional urban lifestyle. Housed in a recent residence with concierge service and a rooftop pool, the apartment features a bright living room opening onto a dining terrace, two master suites with walk-in closets, and refined oak and black marble finishes. Fully equipped with state-of-the-art smart home systems.",
      ar: "تقع هذه الشقة الفاخرة في قلب حي جيليز الحديث والحيوي بمراكش، وتوفر أسلوب حياة حضري استثنائي. يقع العقار في إقامة حديثة مع خدمة كونسيرج ومسبح على السطح، وتضم صالة مشرقة تفتح على شرفة لتناول الطعام، وجناحين رئيسيين مع غرف ملابس، وتشطيبات راقية من خشب البلوط والرخام الأسود. مجهزة بالكامل بنظام أتمتة منزلي متطور."
    },
    priceMAD: 2800000,
    beds: 2,
    baths: 2,
    surface: 110,
    locationName: {
      fr: "Guéliz, Marrakech",
      en: "Gueliz, Marrakech",
      ar: "جيليز، مراكش"
    },
    coordinates: [31.6348, -8.0125],
    status: {
      fr: "Titre Foncier",
      en: "Registered Title",
      ar: "رسم عقاري (محفظ)"
    },
    foreignerEligible: true,
    virtualTourUrl: "#",
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
    ],
    amenities: [
      { id: "pool", icon: "pool", name: { fr: "Piscine de toit", en: "Rooftop Pool", ar: "مسبح على السطح" } },
      { id: "terrace", icon: "deck", name: { fr: "Terrasse", en: "Private Terrace", ar: "شرفة خاصة" } },
      { id: "smart", icon: "settings_remote", name: { fr: "Domotique", en: "Smart Home", ar: "أتمتة منزلية" } },
      { id: "garage", icon: "garage", name: { fr: "Parking Sous-sol", en: "Underground Parking", ar: "مرآب تحت الأرض" } },
      { id: "security", icon: "security", name: { fr: "Sécurité 24/7", en: "24/7 Security", ar: "حراسة 24/7" } }
    ]
  },
  {
    id: "villa-oasis",
    type: "rent",
    category: {
      fr: "Villa en Location",
      en: "Villa for Rent",
      ar: "فيلا للإيجار"
    },
    title: {
      fr: "Villa Oasis",
      en: "Oasis Villa",
      ar: "فيلا الواحة"
    },
    shortDescription: {
      fr: "Location longue durée. Villa contemporaine de 400m² avec piscine, sur la route de l'Ourika. 4 chambres.",
      en: "Long-term rental. Contemporary 400sqm villa with pool, on Ourika road. 4 bedrooms.",
      ar: "إيجار طويل الأمد. فيلا معاصرة بمساحة 400 متر مربع مع مسبح، على طريق أوريكا. 4 غرف نوم."
    },
    description: {
      fr: "Idéalement située sur la prestigieuse Route de l'Ourika, à seulement 15 minutes du centre-ville, cette villa contemporaine est un écrin de tranquillité. Bordée d'un jardin paysager de 2000m² planté d'oliviers, elle dispose d'une belle piscine privative, de quatre grandes chambres en suite, d'un espace de travail et d'un séjour double avec de larges baies vitrées ouvrant sur les montagnes de l'Atlas. Equipement solaire performant.",
      en: "Ideally located on the prestigious Ourika Road, just 15 minutes from the city center, this contemporary villa is a haven of peace. Surrounded by a 2,000sqm landscaped garden planted with olive trees, it features a beautiful private pool, four large en-suite bedrooms, a dedicated workspace, and a double living room with large glass windows opening onto the Atlas Mountains. Equipped with high-performance solar panels.",
      ar: "تقع هذه الفيلا المعاصرة في موقع مثالي على طريق أوريكا المرموق، على بعد 15 دقيقة فقط من وسط المدينة، وهي واحة من الطمأنينة. محاطة بحديقة منسقة بمساحة 2000 متر مربع مزروعة بأشجار الزيتون، وتتميز بمسبح خاص جميل، وأربع غرف نوم كبيرة بحمامات خاصة، ومساحة عمل، وصالة مزدوجة بنوافذ زجاجية واسعة تطل على جبال الأطلس. مجهزة بألواح شمسية عالية الأداء."
    },
    priceMAD: 35000, // Monthly rent
    beds: 4,
    baths: 4,
    surface: 400,
    locationName: {
      fr: "Route de l'Ourika",
      en: "Ourika Road",
      ar: "طريق أوريكا"
    },
    coordinates: [31.5452, -7.9621],
    status: {
      fr: "Bail Long Terme",
      en: "Long-term Lease",
      ar: "عقد طويل الأمد"
    },
    foreignerEligible: true,
    virtualTourUrl: "#",
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811",
      "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf"
    ],
    amenities: [
      { id: "pool", icon: "pool", name: { fr: "Piscine Privée", en: "Private Pool", ar: "مسبح خاص" } },
      { id: "garden", icon: "park", name: { fr: "Jardin 2000m²", en: "2,000sqm Garden", ar: "حديقة 2000 م²" } },
      { id: "solar", icon: "solar_power", name: { fr: "Énergie Solaire", en: "Solar Powered", ar: "طاقة شمسية" } },
      { id: "wifi", icon: "wifi", name: { fr: "Fibre", en: "Fibre Internet", ar: "ألياف بصرية" } }
    ]
  }
];

// Export to window if in browser environment
if (typeof window !== "undefined") {
  window.EXCHANGE_RATES = EXCHANGE_RATES;
  window.PROPERTIES = PROPERTIES;
}
