// Dictionary of UI translations
const TRANSLATIONS = {
  // Navigation
  "nav_listings": { fr: "Annonces", en: "Listings", ar: "العقارات" },
  "nav_about": { fr: "L'Agence", en: "About Us", ar: "من نحن" },
  "nav_contact": { fr: "Contact", en: "Contact", ar: "اتصل بنا" },

  // Hero Section
  "hero_title": { fr: "Immobilier d'Exception à Marrakech", en: "Exceptional Real Estate in Marrakech", ar: "عقارات استثنائية في مراكش" },
  "hero_subtitle": { fr: "Riads Historiques, Villas de Prestige et Appartements Exclusifs", en: "Historical Riads, Luxury Villas and Exclusive Apartments", ar: "رياضات تاريخية، فيلات فاخرة وشقق حصرية" },
  "search_tab_buy": { fr: "Acheter", en: "Buy", ar: "شراء" },
  "search_tab_rent": { fr: "Louer", en: "Rent", ar: "إيجار" },
  "filter_category": { fr: "Catégorie", en: "Category", ar: "الفئة" },
  "filter_sector": { fr: "Quartier", en: "Neighborhood", ar: "الحي" },
  "filter_budget": { fr: "Budget Max", en: "Max Budget", ar: "الحد الأقصى للميزانية" },
  "filter_surface": { fr: "Surface Min (m²)", en: "Min Surface (sqm)", ar: "المساحة الأدنى (م²)" },
  "filter_rooms": { fr: "Pièces Min", en: "Min Rooms", ar: "الحد الأدنى للغرف" },
  "search_btn": { fr: "Rechercher", en: "Search", ar: "بحث" },

  // Featured Properties
  "featured_title": { fr: "Propriétés en Vedette", en: "Featured Properties", ar: "عقارات مميزة" },
  "featured_subtitle": { fr: "Une sélection rigoureuse de nos plus beaux biens", en: "A curated selection of our finest properties", ar: "مجموعة مختارة بعناية من أجمل عقاراتنا" },
  "view_details": { fr: "Voir les détails", en: "View Details", ar: "التفاصيل" },

  // Neighborhoods
  "neighborhoods_title": { fr: "Découvrez nos Quartiers", en: "Explore Our Neighborhoods", ar: "اكتشف أحياءنا" },
  "neighborhoods_subtitle": { fr: "Vivre au cœur de l'histoire ou dans le calme de la palmeraie", en: "Live in the heart of history or the quiet palm groves", ar: "العيش في قلب التاريخ أو في هدوء واحة النخيل" },
  "sector_medina_desc": { fr: "Le charme authentique des ruelles historiques et des riads séculaires.", en: "The authentic charm of historic alleys and centuries-old riads.", ar: "السحر الأصيل للأزقة التاريخية والرياضات العتيقة." },
  "sector_palmeraie_desc": { fr: "L'exclusivité des villas de prestige nichées dans une oasis paisible.", en: "The exclusivity of luxury villas nestled in a peaceful oasis.", ar: "خصوصية الفيلات الفاخرة التي تقع في واحة هادئة." },
  "sector_gueliz_desc": { fr: "Le Marrakech moderne avec ses boutiques, galeries et restaurants branchés.", en: "Modern Marrakech with its trendy boutiques, galleries, and restaurants.", ar: "مراكش الحديثة بمحلاتها ومعارضها ومطاعمها العصرية." },
  "sector_ourika_desc": { fr: "Tranquillité absolue et vues spectaculaires sur les cimes de l'Atlas.", en: "Absolute tranquility and spectacular views of the Atlas peaks.", ar: "هدوء مطلق وإطلالات رائعة على قمم جبال الأطلس." },

  // Buyer Guide
  "guide_title": { fr: "Guide de l'Acquéreur Étranger", en: "Foreign Buyer's Guide", ar: "دليل المشتري الأجنبي" },
  "guide_subtitle": { fr: "Comment acheter en toute sécurité à Marrakech", en: "How to safely purchase real estate in Marrakech", ar: "كيفية الشراء بأمان في مراكش" },
  "guide_step1_title": { fr: "1. Vérification Juridique", en: "1. Legal Verification", ar: "1. التحقق القانوني" },
  "guide_step1_desc": { fr: "Chaque bien proposé par Riad Elite dispose d'un titre foncier vérifié auprès de la Conservation Foncière.", en: "Every property listing offered by Riad Elite has a verified land title registered at the Conservation Foncière.", ar: "كل عقار معروض من طرف رياض إيليت يتوفر على رسم عقاري محفظ ومؤكد لدى المحافظة العقارية." },
  "guide_step2_title": { fr: "2. Compte Séquestre", en: "2. Escrow Account", ar: "2. حساب الضمان" },
  "guide_step2_desc": { fr: "Les fonds sont sécurisés sur un compte séquestre notarié obligatoire pendant toute la durée de la transaction.", en: "Funds are secured in a mandatory notary escrow account throughout the duration of the transaction.", ar: "يتم تأمين الأموال في حساب ضمان موثق إلزامي طوال فترة المعاملة." },
  "guide_step3_title": { fr: "3. Rapatriement Garanti", en: "3. Guaranteed Repatriation", ar: "3. ضمان إعادة التحويل" },
  "guide_step3_desc": { fr: "La convertibilité et le rapatriement des capitaux et plus-values sont garantis par l'Office des Changes.", en: "Convertibility and repatriation of capital and capital gains are guaranteed by the Office des Changes.", ar: "قابلية تحويل وإعادة تحويل الرساميل والأرباح مضمونة من طرف مكتب الصرف." },

  // Stats
  "stats_satisfied": { fr: "Clients Satisfaits", en: "Satisfied Clients", ar: "عملاء راضون" },
  "stats_volume": { fr: "Volume Transactions", en: "Transaction Volume", ar: "حجم المعالملات" },
  "stats_rating": { fr: "Note Google", en: "Google Rating", ar: "تقييم جوجل" },

  // Footer & General Form Elements
  "footer_rights": { fr: "© 2026 Riad Elite Marrakech. Tous droits réservés.", en: "© 2026 Riad Elite Marrakech. All rights reserved.", ar: "© 2026 رياض إيليت مراكش. جميع الحقوق محفوظة." },
  "footer_privacy": { fr: "Politique de Confidentialité", en: "Privacy Policy", ar: "سياسة الخصوصية" },
  "footer_terms": { fr: "Mentions Légales", en: "Terms of Service", ar: "الشروط والأحكام" },
  "footer_contact": { fr: "Nous Contacter", en: "Contact Us", ar: "اتصل بنا" },

  // Contact page
  "contact_title": { fr: "Contactez Nos Experts", en: "Contact Our Experts", ar: "اتصل بخبرائنا" },
  "contact_subtitle": { fr: "Un accompagnement personnalisé pour votre projet à Marrakech", en: "A personalized guidance for your Marrakech project", ar: "مواكبة مخصصة لمشروعك في مراكش" },
  "form_name": { fr: "Nom Complet", en: "Full Name", ar: "الاسم الكامل" },
  "form_email": { fr: "Adresse Email", en: "Email Address", ar: "البريد الإلكتروني" },
  "form_phone": { fr: "Téléphone", en: "Phone Number", ar: "رقم الهاتف" },
  "form_message": { fr: "Message / Projet", en: "Message / Project", ar: "الرسالة / المشروع" },
  "form_consent": { fr: "J'accepte le traitement de mes données personnelles conformément à la loi 09-08 (Maroc).", en: "I consent to the treatment of my personal data under Moroccan law 09-08.", ar: "أوافق على معالجة بياناتي الشخصية وفقاً للقانون 09-08 (المغرب)." },
  "form_submit": { fr: "Envoyer la demande", en: "Submit Inquiry", ar: "إرسال الطلب" },
  "response_guarantee": { fr: "Réponse garantie sous 24 heures.", en: "Guaranteed response within 24 hours.", ar: "الرد مضمون في غضون 24 ساعة." },

  // Search details
  "search_title": { fr: "Rechercher un Bien à Marrakech", en: "Search Properties in Marrakech", ar: "البحث عن عقار في مراكش" },
  "sort_label": { fr: "Trier par", en: "Sort by", ar: "ترتيب حسب" },
  "sort_price_asc": { fr: "Prix : Croissant", en: "Price: Low to High", ar: "السعر: من الأقل إلى الأعلى" },
  "sort_price_desc": { fr: "Prix : Décroissant", en: "Price: High to Low", ar: "السعر: من الأعلى إلى الأقل" },
  "sort_surface_desc": { fr: "Surface : Décroissante", en: "Surface: Large to Small", ar: "المساحة: من الأكبر إلى الأصغر" },
  "map_clusters": { fr: "Carte Interactive", en: "Interactive Map", ar: "خريطة تفاعلية" },
  "save_search_btn": { fr: "Créer une Alerte", en: "Create Alert", ar: "إنشاء تنبيه" },
  "alert_modal_title": { fr: "Créer une alerte email", en: "Create Email Alert", ar: "إنشاء تنبيه عبر البريد" },
  "results_found": { fr: "biens trouvés", en: "properties found", ar: "عقارات تم العثور عليها" },

  // Property Details
  "badge_verified": { fr: "Vérifié", en: "Verified Title", ar: "موثق" },
  "badge_exclusive": { fr: "Exclusivité", en: "Exclusive", ar: "حصري" },
  "virtual_tour_btn": { fr: "Visite Virtuelle 360°", en: "360° Virtual Tour", ar: "جولة افتراضية 360°" },
  "book_visit_btn": { fr: "Demander une visite", en: "Schedule a Visit", ar: "طلب زيارة" },
  "distance_buyer_title": { fr: "Espace Acheteur à Distance", en: "Remote Buyer Space", ar: "مساحة المشتري عن بعد" },
  "distance_buyer_desc": { fr: "Planifiez une visite guidée en appel vidéo (WhatsApp/Google Meet) et téléchargez le dossier foncier validé.", en: "Schedule a live video-call tour (WhatsApp/Google Meet) and download the validated property deeds package.", ar: "خطط لجولة إرشادية بالفيديو (واتساب/جوجل ميت) وحمّل الملف القانوني المعتمد للعقار." },
  "schedule_video_tour": { fr: "Planifier Visite Vidéo", en: "Schedule Video Tour", ar: "جدولة جولة فيديو" },
  "download_legal_pack": { fr: "Télécharger Dossier Juridique (PDF)", en: "Download Legal Package (PDF)", ar: "تحميل الملف القانوني (PDF)" },
  "similar_properties": { fr: "Propriétés Similaires", en: "Similar Properties", ar: "عقارات مشابهة" },
  "acquisition_foreigner_notice": {
    fr: "Acquisition 100% autorisée pour les étrangers. Titre foncier vérifié par l'agence.",
    en: "100% legal ownership for foreigners. Land registry title validated by our agency.",
    ar: "شراء قانوني بنسبة 100% للأجانب. رسم عقاري محفظ ومؤكد من طرف الوكالة."
  },

  // Interactive AI Assistant
  "chat_title": { fr: "Assistant IA de Recherche", en: "AI Search Assistant", ar: "مساعد البحث بالذكاء الاصطناعي" },
  "chat_placeholder": { fr: "Ex: Riad avec piscine sous 500k EUR...", en: "Ex: Riad with pool under 500k EUR...", ar: "مثال: رياض مع مسبح بأقل من 500 ألف يورو..." },
  "chat_welcome": {
    fr: "Bonjour ! Je suis votre conseiller virtuel Riad Elite. Dites-moi ce que vous recherchez (ex: 'Riad à la Médina avec 5 chambres' ou 'Villa en location à Ourika').",
    en: "Hello! I am your Riad Elite virtual advisor. Tell me what you are looking for (e.g., 'Riad in Medina with 5 beds' or 'Villa for rent in Ourika').",
    ar: "مرحباً! أنا مستشارك الافتراضي لرياض إيليت. أخبرني بما تبحث عنه (مثال: 'رياض بالمدينة مع 5 غرف' أو 'فيلا للإيجار في أوريكا')."
  },
  "chat_no_match": {
    fr: "Désolé, je ne trouve pas de bien correspondant à tous ces critères. Essayez d'élargir votre recherche ou de filtrer par quartier.",
    en: "Sorry, I couldn't find properties matching those criteria. Try expanding your search or filtering by neighborhood.",
    ar: "عذراً، لم أجد عقارات تطابق هذه المعايير. حاول توسيع نطاق البحث أو التصفية حسب الحي."
  },
  "chat_match_prefix": {
    fr: "J'ai trouvé des biens correspondant à vos critères :",
    en: "I found properties matching your search criteria:",
    ar: "لقد وجدت عقارات تطابق معاييرك:"
  }
};

// State manager
const I18nState = {
  lang: localStorage.getItem("riad_elite_lang") || "fr",
  currency: localStorage.getItem("riad_elite_currency") || "MAD"
};

// Translate all elements with data-i18n attributes
function translateUI() {
  const currentLang = I18nState.lang;
  
  // Set HTML dir and lang
  const htmlEl = document.documentElement;
  htmlEl.setAttribute("lang", currentLang);
  if (currentLang === "ar") {
    htmlEl.setAttribute("dir", "rtl");
    htmlEl.classList.add("rtl-mode");
    // Load Cairo Font dynamically for Arabic if not present
    if (!document.getElementById("cairo-font")) {
      const link = document.createElement("link");
      link.id = "cairo-font";
      link.rel = "stylesheet";
      link.href = "https://fonts.googleapis.com/css2?family=Cairo:wght@200..900&display=swap";
      document.head.appendChild(link);
    }
    document.body.style.fontFamily = "'Cairo', 'Manrope', sans-serif";
  } else {
    htmlEl.setAttribute("dir", "ltr");
    htmlEl.classList.remove("rtl-mode");
    document.body.style.fontFamily = "'Manrope', sans-serif";
  }

  // Update text elements
  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.getAttribute("data-i18n");
    if (TRANSLATIONS[key] && TRANSLATIONS[key][currentLang]) {
      element.textContent = TRANSLATIONS[key][currentLang];
    }
  });

  // Update input placeholders
  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
    const key = element.getAttribute("data-i18n-placeholder");
    if (TRANSLATIONS[key] && TRANSLATIONS[key][currentLang]) {
      element.setAttribute("placeholder", TRANSLATIONS[key][currentLang]);
    }
  });

  // Highlight active lang switcher UI
  document.querySelectorAll("[data-lang-select]").forEach(el => {
    const l = el.getAttribute("data-lang-select");
    if (l === currentLang) {
      el.classList.add("text-primary", "border-b", "border-primary");
      el.classList.remove("text-on-surface-variant");
    } else {
      el.classList.remove("text-primary", "border-b", "border-primary");
      el.classList.add("text-on-surface-variant", "hover:text-primary");
    }
  });

  // Highlight active currency switcher UI
  document.querySelectorAll("[data-currency-select]").forEach(el => {
    const c = el.getAttribute("data-currency-select");
    if (c === I18nState.currency) {
      el.classList.add("text-primary", "border-b", "border-primary");
      el.classList.remove("text-on-surface-variant");
    } else {
      el.classList.remove("text-primary", "border-b", "border-primary");
      el.classList.add("text-on-surface-variant", "hover:text-primary");
    }
  });

  // Trigger custom event so pages can re-render listings or custom items
  window.dispatchEvent(new CustomEvent("riad_elite_i18n_changed", { detail: I18nState }));
}

// Convert and format price
function formatPrice(madPrice, outputCurrency = I18nState.currency) {
  const rate = window.EXCHANGE_RATES ? window.EXCHANGE_RATES[outputCurrency] : 1;
  const converted = Math.round(madPrice * rate);

  // Formatting based on currency symbol
  if (outputCurrency === "MAD") {
    // Format: 12.500.000 MAD
    const formatted = converted.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return I18nState.lang === "ar" ? `${formatted} د.م.` : `${formatted} MAD`;
  } else if (outputCurrency === "EUR") {
    const formatted = converted.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return `${formatted} €`;
  } else if (outputCurrency === "USD") {
    const formatted = converted.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return `$${formatted}`;
  }
  return madPrice + " MAD";
}

// Initialize listeners on page load
document.addEventListener("DOMContentLoaded", () => {
  // Bind language togglers
  document.querySelectorAll("[data-lang-select]").forEach(el => {
    el.addEventListener("click", () => {
      const newLang = el.getAttribute("data-lang-select");
      I18nState.lang = newLang;
      localStorage.setItem("riad_elite_lang", newLang);
      translateUI();
    });
  });

  // Bind currency togglers
  document.querySelectorAll("[data-currency-select]").forEach(el => {
    el.addEventListener("click", () => {
      const newCurr = el.getAttribute("data-currency-select");
      I18nState.currency = newCurr;
      localStorage.setItem("riad_elite_currency", newCurr);
      translateUI();
    });
  });

  // Initial translation trigger
  translateUI();
});

// Export functions to window
window.I18nState = I18nState;
window.translateUI = translateUI;
window.formatPrice = formatPrice;
