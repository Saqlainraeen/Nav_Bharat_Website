/* ==========================================================================
   NAV BHARAT IMPEX - Interactive Bilingual Frontend System (script.js)
   ========================================================================== */

// --- 0. Complete Bilingual Translation Dictionary ---
const translations = {
  en: {
    logo_text: "Nav Bharat Impex",
    nav_home: "Home",
    nav_about: "About",
    nav_paddy: "Paddy Varieties",
    nav_wheat: "Wheat Varieties",
    nav_contact: "Contact",
    nav_enquire: "Enquire Now",
    hero_badge: "Direct from Purwa Unnao, Uttar Pradesh",
    hero_title: "Cultivating Excellence, <br>Harvesting <span>Trusted Yields</span>",
    hero_desc: "Nav Bharat Impex is Uttar Pradesh's premier supplier of high-yield certified Paddy Seeds and Wheat grains. Empowering farmers nationwide with disease-resistant, premium seed varieties for record crops.",
    hero_btn_paddy: "Explore Our Varieties",
    hero_btn_enquiry: "Send Seed Enquiry",
    spec_certified: "Certified",
    spec_purity: "Purity",
    spec_germination: "Germination",
    about_subtitle: "Premium Seed Supplier",
    about_title: "Rooted in Quality, Driven by Agriculture Excellence",
    about_desc_1: "At Nav Bharat Impex, based in the fertile heartland of Purwa Unnao, Uttar Pradesh, we are committed to delivering unmatched agricultural inputs. We specialize in supplying high-performance Paddy (Rice) seeds and highly adaptive Wheat varieties that help farmers achieve maximum yield density.",
    about_desc_2: "Every grain we distribute undergoes strict organic conditioning and moisture control, ensuring absolute purity and disease resistance. Trusted by regional distribution hubs and local cultivators alike.",
    about_address: "Purwa Unnao, Uttar Pradesh (209825)",
    about_owner: "Proprietor: Sibtain",
    trust_1_title: "100% Certified",
    trust_1_desc: "Officially tested and certified high-grade seeds.",
    trust_2_title: "High Yield Index",
    trust_2_desc: "Engineered for maximum bumper grain yields per acre.",
    trust_3_title: "Superb Purity",
    trust_3_desc: "Zero weed seeds, zero gravel, absolute seed grading.",
    trust_4_title: "Pan India Supply",
    trust_4_desc: "Fast regional dispatch logistics to multiple states.",
    paddy_subtitle: "Premium Grain Division",
    paddy_title: "Premium Paddy & Seeds",
    paddy_desc: "Explore our curated line of premium certified Paddy seed varieties. High-germination seeds ideal for rich textures, exquisite aroma, and massive volume outputs.",
    paddy_c1_badge: "Premium Aromatic",
    paddy_c1_name: "Pusa Basmati Paddy",
    paddy_c1_desc: "The gold standard of aromatic long-grain rice. Famous for doubling its length post-cooking with a distinct sweet scent. Highly sought-after export grade.",
    spec_lbl_maturity: "Maturity",
    spec_lbl_yield: "Avg. Yield",
    spec_lbl_grain_type: "Grain Type",
    spec_lbl_purity: "Purity",
    paddy_c1_val_1: "115 - 120 Days",
    paddy_c1_val_2: "18 - 22 Q/Acre",
    paddy_c1_val_3: "Extra Long Slender",
    paddy_c1_val_4: "99.5% Certified",
    product_cta_btn: "Send Enquiry",
    paddy_c2_badge: "Saline Resilient",
    paddy_c2_name: "CSR30 Basmati",
    paddy_c2_desc: "Highly specialized, salt-tolerant premium slender basmati. Excellent adaptability to waterlogged and moderately saline soils of northern plains.",
    paddy_c2_val_1: "135 - 140 Days",
    paddy_c2_val_2: "15 - 18 Q/Acre",
    paddy_c2_val_3: "Saline/Sodic Soils",
    paddy_c2_val_4: "Very High Aromatic",
    paddy_c3_badge: "Water Saving",
    paddy_c3_name: "PB1509 Paddy",
    paddy_c3_desc: "Extremely short maturity basmati variety. Perfect for conserving groundwater, saving irrigation electricity cost, and leaving time for potato/wheat rotation.",
    paddy_c3_val_1: "110 - 115 Days",
    paddy_c3_val_2: "22 - 25 Q/Acre",
    paddy_c3_val_3: "30% Less Irrigation",
    paddy_c3_val_4: "High Recovery Rate",
    paddy_c4_badge: "High Volume Yield",
    paddy_c4_name: "Moti Paddy",
    paddy_c4_desc: "Robust, short, bold grain. High density weight paddy with high wind resistance (preventing crop lodging). Best suited for local coarse grain milling channels.",
    paddy_c4_val_1: "125 - 130 Days",
    paddy_c4_val_2: "25 - 30 Q/Acre",
    paddy_c4_val_3: "Heavy Bold Kernel",
    paddy_c4_val_4: "Highly Resistant",
    wheat_subtitle: "Premium Wheat Division",
    wheat_title: "Sleek Wheat Varieties",
    wheat_desc: "Explore our high-demand robust Wheat seeds. Selected specifically for the clay-loam soils of Uttar Pradesh and surrounding wheat belts to ensure glowing golden grain luster.",
    wheat_c1_badge: "Premium Chapati Quality",
    wheat_c1_name: "Wheat Variety 2976",
    wheat_c1_desc: "Renowned amber grain wheat seed. Yields high gluten strength flour, ideal for premium soft chapati textures. Exceptional resistance to early heat shocks.",
    wheat_c1_val_1: "120 - 125 Days",
    wheat_c1_val_2: "20 - 24 Q/Acre",
    wheat_c1_val_3: "Bright Amber Glassy",
    wheat_c1_val_4: "High (Excellent Softness)",
    wheat_c2_badge: "Rust Resistant",
    wheat_c2_name: "Wheat Variety 154",
    wheat_c2_desc: "High-adaptability classic seed that thrives even in poor clay loam profiles. Displays massive resistance to Yellow and Brown rust diseases. Very stable field return.",
    wheat_c2_val_1: "130 - 135 Days",
    wheat_c2_val_2: "22 - 26 Q/Acre",
    wheat_c2_val_3: "Excellent Resistance",
    wheat_c2_val_4: "Ideal for Late Sowing",
    enquiry_subtitle: "Direct Desk Enquiry",
    enquiry_title: "Secure Certified Seeds <br>for Your <span>Next Bumper Harvest</span>",
    enquiry_desc: "Fill out our quick order request. Our dispatch desk in Purwa Unnao will review inventory and contact you with seasonal pricing, bulk freight rates, and delivery times.",
    call_desk_1: "Call Dispatch Desk 1",
    call_desk_2: "Call Dispatch Desk 2",
    contact_owner_lbl: "Proprietor Desk",
    form_header: "Request Bulk Call-Back",
    label_name: "Full Name",
    label_phone: "Phone Number",
    label_variety: "Variety Required",
    select_opt_select: "Select Variety",
    select_grp_paddy: "Premium Paddy & Paddy Seeds",
    select_grp_wheat: "Sleek Wheat Seeds",
    select_opt_other: "Other/Mixed Grain",
    label_qty: "Quantity (Quintals)",
    form_submit_btn: "Register Order Enquiry",
    success_title: "Enquiry Registered!",
    success_desc: "Your details have been locked into our Purwa Unnao dispatch ledger. We will call you shortly.",
    success_wa_btn: "Send via WhatsApp Chat",
    success_back_btn: "Back to Form",
    map_subtitle: "Local Hub Presence",
    map_title: "Visit Our Depot",
    map_desc: "Conveniently situated in Purwa, Unnao District, Uttar Pradesh. Stop by our loading dock for direct purchase, certified ledger clearance, and seed grading inspections.",
    map_card_desc: "Our main loading dock and storage warehouse is situated in the central agricultural district, well connected by broad highways for direct logistics container trucks.",
    map_address_title: "Warehouse & Depot Address",
    map_hours_title: "Operating Hours",
    map_hours_desc: "Mon - Sat: 8:00 AM - 6:00 PM (Closed Sundays)",
    map_directions_btn: "Get Directions in Google Maps",
    footer_brand_desc: "Top-tier Paddy Supplier and Paddy Seed Seller based in Purwa Unnao, UP. Dedicated to offering state certified, high-germination paddy and wheat seeds to boost farming prosperity.",
    footer_nav_title: "Seed Varieties",
    footer_contact_title: "Contact Purwa Unnao",
    footer_owner_lbl: "Proprietor:",
    footer_copy: "© 2026 Nav Bharat Impex. All rights reserved.",
    footer_credits: "Designed with 🌾 for farmers. Purwa Unnao, UP.",
    wa_badge: "🌾 Order enquiry on WhatsApp?"
  },
  hi: {
    logo_text: "नव भारत इम्पेक्स",
    nav_home: "मुख्य पृष्ठ",
    nav_about: "हमारे बारे में",
    nav_paddy: "धान की किस्में",
    nav_wheat: "गेहूँ की किस्में",
    nav_contact: "संपर्क करें",
    nav_enquire: "पूछताछ करें",
    hero_badge: "पूर्वा उन्नाव, उत्तर प्रदेश से सीधे",
    hero_title: "उत्कृष्टता की खेती, <br><span>विश्वसनीय उपज</span> की कटाई",
    hero_desc: "नव भारत इम्पेक्स उत्तर प्रदेश में उच्च उपज वाले प्रमाणित धान के बीजों और गेहूँ के दानों का प्रमुख आपूर्तिकर्ता है। हम देश भर के किसानों को रिकॉर्ड फसल के लिए रोग-प्रतिरोधी, प्रीमियम बीजों के साथ सशक्त बनाते हैं।",
    hero_btn_paddy: "हमारी किस्मों को देखें",
    hero_btn_enquiry: "बीज पूछताछ भेजें",
    spec_certified: "प्रमाणित",
    spec_purity: "शुद्धता",
    spec_germination: "अंकुरण क्षमता",
    about_subtitle: "प्रीमियम बीज आपूर्तिकर्ता",
    about_title: "गुणवत्ता में निहित, कृषि उत्कृष्टता द्वारा संचालित",
    about_desc_1: "उत्तर प्रदेश के उपजाऊ पूर्वा उन्नाव जिले में स्थित नव भारत इम्पेक्स में हम बेहतरीन कृषि उत्पाद प्रदान करने के लिए प्रतिबद्ध हैं। हम उच्च प्रदर्शन वाले धान (चावल) के बीजों और अत्यधिक अनुकूलनीय गेहूँ की किस्मों की आपूर्ति करने में विशेषज्ञ हैं जो किसानों को अधिकतम पैदावार प्राप्त करने में मदद करते हैं।",
    about_desc_2: "हमारे द्वारा वितरित प्रत्येक बीज सख्त जैविक कंडीशनिंग और नमी नियंत्रण से गुजरता है, जिससे पूर्ण शुद्धता और रोग प्रतिरोधक क्षमता सुनिश्चित होती है। क्षेत्रीय वितरण केंद्रों और स्थानीय उत्पादकों द्वारा समान रूप से विश्वसनीय।",
    about_address: "पूर्वा उन्नाव, उत्तर प्रदेश (209825)",
    about_owner: "प्रोप्राइटर: सिबतेन",
    trust_1_title: "100% प्रमाणित",
    trust_1_desc: "आधिकारिक तौर पर परीक्षित और प्रमाणित उच्च श्रेणी के बीज।",
    trust_2_title: "उच्च उपज सूचकांक",
    trust_2_desc: "प्रति एकड़ बम्पर अनाज उत्पादन के लिए विशेष रूप से तैयार।",
    trust_3_title: "शानदार शुद्धता",
    trust_3_desc: "खरपतवार के बीजों से मुक्त, उत्कृष्ट बीज ग्रेडिंग।",
    trust_4_title: "अखिल भारतीय आपूर्ति",
    trust_4_desc: "कई राज्यों में त्वरित क्षेत्रीय प्रेषण और रसद सुविधा।",
    paddy_subtitle: "प्रीमियम अनाज प्रभाग",
    paddy_title: "प्रीमियम धान और बीज",
    paddy_desc: "प्रीमियम प्रमाणित धान के बीज किस्मों की हमारी चुनिंदा श्रृंखला का अन्वेषण करें। बेहतरीन बनावट, उत्कृष्ट सुगंध और भारी पैदावार के लिए आदर्श बीज।",
    paddy_c1_badge: "प्रीमियम सुगंधित",
    paddy_c1_name: "पूसा बासमती धान",
    paddy_c1_desc: "सुगंधित लंबे दाने वाले चावल का स्वर्ण मानक। पकाने के बाद अपनी लंबाई दोगुनी करने और विशिष्ट मीठी सुगंध के लिए प्रसिद्ध। निर्यात के लिए सबसे पसंदीदा विकल्प।",
    spec_lbl_maturity: "तैयार होने की अवधि",
    spec_lbl_yield: "औसत उपज",
    spec_lbl_grain_type: "अनाज का प्रकार",
    spec_lbl_purity: "शुद्धता",
    paddy_c1_val_1: "115 - 120 दिन",
    paddy_c1_val_2: "18 - 22 क्विंटल/एकड़",
    paddy_c1_val_3: "अत्यधिक लंबा और पतला",
    paddy_c1_val_4: "99.5% प्रमाणित",
    product_cta_btn: "पूछताछ भेजें",
    paddy_c2_badge: "खारेपन के अनुकूल",
    paddy_c2_name: "सीएसआर३० (CSR30) बासमती",
    paddy_c2_desc: "खारे पानी और खारी मिट्टी के अनुकूल प्रीमियम पतला बासमती। उत्तरी मैदानों के जलभराव वाले और मध्यम खारे क्षेत्रों के लिए सर्वोत्तम अनुकूलन क्षमता।",
    paddy_c2_val_1: "135 - 140 दिन",
    paddy_c2_val_2: "15 - 18 क्विंटल/एकड़",
    paddy_c2_val_3: "लवणीय/खारी मिट्टी के लिए",
    paddy_c2_val_4: "अत्यंत सुगंधित",
    paddy_c3_badge: "पानी की बचत",
    paddy_c3_name: "पीबी१५०९ (PB1509) धान",
    paddy_c3_desc: "बहुत ही कम समय में पकने वाली बासमती किस्म। भूजल के संरक्षण, सिंचाई की लागत बचाने और आलू/गेहूँ के फसल चक्र के लिए सबसे अनुकूल बीज।",
    paddy_c3_val_1: "110 - 115 दिन",
    paddy_c3_val_2: "22 - 25 क्विंटल/एकड़",
    paddy_c3_val_3: "30% कम सिंचाई की आवश्यकता",
    paddy_c3_val_4: "उच्च चावल रिकवरी दर",
    paddy_c4_badge: "भारी पैदावार मात्रा",
    paddy_c4_name: "मोती धान",
    paddy_c4_desc: "मजबूत, मोटा और भारी दाना। तेज हवाओं का सामना करने वाला और गिरने के प्रति अत्यधिक प्रतिरोधी धान। घरेलू मिलिंग चैनलों के लिए सबसे पसंदीदा विकल्प।",
    paddy_c4_val_1: "125 - 130 दिन",
    paddy_c4_val_2: "25 - 30 क्विंटल/एकड़",
    paddy_c4_val_3: "भारी मजबूत दाना",
    paddy_c4_val_4: "गिरने के प्रति अत्यधिक प्रतिरोधी",
    wheat_subtitle: "प्रीमियम गेहूँ प्रभाग",
    wheat_title: "उन्नत गेहूँ की किस्में",
    wheat_desc: "हमारे उच्च मांग वाले गेहूँ के बीजों को देखें। चमकदार सुनहरे दानों की चमक सुनिश्चित करने के लिए उत्तर प्रदेश की दोमट मिट्टी के लिए विशेष रूप से चयनित।",
    wheat_c1_badge: "उत्कृष्ट चपाती गुणवत्ता",
    wheat_c1_name: "गेहूँ किस्म २९७६ (2976)",
    wheat_c1_desc: "प्रसिद्ध सुनहरे एम्बर दानों वाला गेहूँ का बीज। अत्यधिक नरम और स्वादिष्ट रोटियाँ बनाने के लिए उत्तम। शुरुआती गर्मी के थपेड़ों को सहन करने की असाधारण क्षमता।",
    wheat_c1_val_1: "120 - 125 दिन",
    wheat_c1_val_2: "20 - 24 क्विंटल/एकड़",
    wheat_c1_val_3: "चमकदार सुनहरी आभा युक्त",
    wheat_c1_val_4: "उच्च ग्लूटेन (अत्यधिक कोमलता)",
    wheat_c2_badge: "गेरुआ/रस्ट रोग प्रतिरोधी",
    wheat_c2_name: "गेहूँ किस्म १५४ (154)",
    wheat_c2_desc: "कम उपजाऊ या कठिन मिट्टी में भी फलने-फूलने वाला अत्यधिक अनुकूलनीय पारंपरिक बीज। पीला और भूरा गेरुआ (रस्ट) रोग के प्रति अभेद्य प्रतिरोधक क्षमता।",
    wheat_c2_val_1: "130 - 135 दिन",
    wheat_c2_val_2: "22 - 26 क्विंटल/एकड़",
    wheat_c2_val_3: "उत्कृष्ट रोग प्रतिरोधक क्षमता",
    wheat_c2_val_4: "पछेती बुवाई के लिए भी आदर्श",
    enquiry_subtitle: "सीधी पूछताछ डेस्क",
    enquiry_title: "अपनी अगली <span>बम्पर फसल</span> के लिए <br>प्रमाणित बीज सुरक्षित करें",
    enquiry_desc: "हमारी त्वरित ऑर्डर पूछताछ भरें। पूर्वा उन्नाव में हमारी डिस्पैच डेस्क आपके ऑर्डर की समीक्षा करेगी और आपसे मौसमी दरों, थोक भाड़े और डिलीवरी के लिए संपर्क करेगी।",
    call_desk_1: "डिस्पैच डेस्क 1 को कॉल करें",
    call_desk_2: "डिस्पैच डेस्क 2 को कॉल करें",
    contact_owner_lbl: "प्रोप्राइटर डेस्क",
    form_header: "थोक ऑर्डर कॉल-बैक का अनुरोध करें",
    label_name: "पूरा नाम",
    label_phone: "फ़ोन नंबर",
    label_variety: "आवश्यक बीज किस्म",
    select_opt_select: "किस्म का चयन करें",
    select_grp_paddy: "प्रीमियम धान और धान के बीज",
    select_grp_wheat: "उन्नत गेहूँ के बीज",
    select_opt_other: "अन्य अनाज/मिश्रित किस्में",
    label_qty: "मात्रा (क्विंटल में)",
    form_submit_btn: "ऑर्डर पूछताछ दर्ज करें",
    success_title: "पूछताछ दर्ज हो गई है!",
    success_desc: "आपका विवरण पूर्वा उन्नाव डिस्पैच बहीखाता में सुरक्षित कर लिया गया है। हम आपसे जल्द ही संपर्क करेंगे।",
    success_wa_btn: "व्हाट्सएप चैट द्वारा भेजें",
    success_back_btn: "वापस फॉर्म पर जाएं",
    map_subtitle: "स्थानीय डिपो उपस्थिति",
    map_title: "हमारे डिपो पर पधारें",
    map_desc: "पूर्वा, उन्नाव जिला, उत्तर प्रदेश में आसानी से सुलभ स्थान पर स्थित। बीजों की सीधी खरीद, सरकारी प्रमाणित लेन-देन और गुणवत्ता निरीक्षण के लिए हमारे गोदाम पर आएं।",
    map_card_desc: "हमारा मुख्य लोडिंग डॉक और भंडारण गोदाम कृषि बेल्ट के केंद्र में स्थित है, जो भारी परिवहन ट्रकों और वाहनों के लिए चौड़े राजमार्गों से अच्छी तरह जुड़ा हुआ है।",
    map_address_title: "गोदाम और डिपो का पता",
    map_hours_title: "कार्य का समय",
    map_hours_desc: "सोम - शनि: सुबह 8:00 से शाम 6:00 बजे तक (रविवार बंद)",
    map_directions_btn: "गूगल मैप्स पर रास्ता देखें",
    footer_brand_desc: "पूर्वा उन्नाव, उत्तर प्रदेश में स्थित धान के अग्रणी आपूर्तिकर्ता और प्रमाणित बीज विक्रेता। किसानों की खुशहाली बढ़ाने के लिए राज्य प्रमाणित, उच्च अंकुरण क्षमता वाले बीजों की आपूर्ति के प्रति समर्पित।",
    footer_nav_title: "बीज की किस्में",
    footer_contact_title: "पूर्वा उन्नाव संपर्क",
    footer_owner_lbl: "प्रोप्राइटर:",
    footer_copy: "© 2026 नव भारत इम्पेक्स. सर्वाधिकार सुरक्षित।",
    footer_credits: "किसानों की समृद्धि के लिए 🌾 द्वारा निर्मित। पूर्वा उन्नाव, उ.प्र.",
    wa_badge: "🌾 व्हाट्सएप पर ऑर्डर पूछताछ करें?"
  }
};

document.addEventListener('DOMContentLoaded', () => {

  // --- DOM Elements ---
  const header = document.querySelector('.header');
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');
  const mobileNavLinks = document.querySelectorAll('.mobile-menu .nav-link');
  const scrollTopBtn = document.querySelector('.scroll-top-btn');
  const whatsappBubble = document.querySelector('.whatsapp-bubble');
  const whatsappLink = document.querySelector('#whatsapp-chat-link');
  const whatsappBtn = document.querySelector('.whatsapp-btn');

  // Language Switch Buttons
  const langToggle = document.getElementById('langToggle');
  const mobileLangToggle = document.getElementById('mobileLangToggle');

  // Enquiry Form Elements
  const enquiryForm = document.getElementById('enquiryForm');
  const formSuccessCard = document.querySelector('.form-success-card');
  const btnCloseSuccess = document.getElementById('btnCloseSuccess');
  const btnSuccessWhatsapp = document.getElementById('btnSuccessWhatsapp');

  // Input fields
  const nameInput = document.getElementById('formName');
  const phoneInput = document.getElementById('formPhone');
  const qtyInput = document.getElementById('formQty');
  const cropInput = document.getElementById('formCropType');

  // Contact WhatsApp Number
  const PRIMARY_WHATSAPP = '919450943745'; // International format for 9450943745

  // --- 1. Dynamic Glass Header Scroll Effect ---
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
      scrollTopBtn.classList.add('active');
    } else {
      header.classList.remove('scrolled');
      scrollTopBtn.classList.remove('active');
    }
  });

  // --- 2. Mobile Menu Toggler (Drawer Navigation) ---
  const toggleMobileMenu = () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
    mobileMenuOverlay.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : 'auto';
  };

  hamburger.addEventListener('click', toggleMobileMenu);
  mobileMenuOverlay.addEventListener('click', toggleMobileMenu);

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileMenu.classList.contains('open')) {
        toggleMobileMenu();
      }
    });
  });

  // --- 3. Scroll Entrance Animations (Intersection Observer) ---
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

  // --- 4. Scroll To Top Action ---
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // --- 5. Language Switcher Logic ---
  let currentLang = localStorage.getItem('preferredLang') || 'en';

  const applyTextWithSVGPreservation = (element, text) => {
    const svg = element.querySelector('svg');
    if (svg) {
      const svgClone = svg.cloneNode(true);
      element.innerHTML = '';
      element.appendChild(svgClone);
      element.appendChild(document.createTextNode(' ' + text));
    } else {
      element.innerHTML = text;
    }
  };

  const setLanguage = (lang) => {
    currentLang = lang;
    localStorage.setItem('preferredLang', lang);
    document.documentElement.setAttribute('lang', lang);

    // Apply translations
    const translatableElements = document.querySelectorAll('[data-translate]');
    translatableElements.forEach(el => {
      const key = el.getAttribute('data-translate');
      if (translations[lang] && translations[lang][key]) {
        applyTextWithSVGPreservation(el, translations[lang][key]);
      }
    });

    // Update Form Validation Message Localizations
    updateValidationPlaceholders(lang);

    // Update toggle buttons text label (Display the opposite language options)
    const buttonLabel = lang === 'en' ? 'हिन्दी' : 'English';
    if (langToggle) langToggle.textContent = buttonLabel;
    if (mobileLangToggle) mobileLangToggle.textContent = buttonLabel;

    // Update WhatsApp links based on current language
    updateWhatsAppMessage();
  };

  // Toggle Action Handler
  const handleLangToggleClick = () => {
    const targetLang = currentLang === 'en' ? 'hi' : 'en';
    setLanguage(targetLang);
  };

  if (langToggle) langToggle.addEventListener('click', handleLangToggleClick);
  if (mobileLangToggle) mobileLangToggle.addEventListener('click', handleLangToggleClick);

  // Form Validation Message Translators
  const updateValidationPlaceholders = (lang) => {
    if (lang === 'hi') {
      nameInput.placeholder = 'उदा. रमेश कुमार';
      phoneInput.placeholder = 'उदा. 9876543210';
      qtyInput.placeholder = 'उदा. 25';
    } else {
      nameInput.placeholder = 'e.g. Ramesh Kumar';
      phoneInput.placeholder = 'e.g. 9876543210';
      qtyInput.placeholder = 'e.g. 25';
    }
  };

  // --- 6. Interactive WhatsApp Link Prefiller ---
  const updateWhatsAppMessage = () => {
    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const qty = qtyInput.value.trim();
    const crop = cropInput.value;

    let text = "";

    if (currentLang === 'hi') {
      const defaultTextHi = "नमस्ते सिबतेन जी / नव भारत इम्पेक्स! मैंने आपकी वेबसाइट देखी और मुझे आपके धान और गेहूँ की उन्नत किस्मों के बीजों के बारे में जानकारी चाहिए।";
      if (name || qty || crop) {
        text = `नमस्ते सिबतेन जी / नव भारत इम्पेक्स!\n\nमैं बीज आर्डर के लिए पूछताछ दर्ज करना चाहता हूँ:\n`;
        if (name) text += `• *नाम:* ${name}\n`;
        if (phone) text += `• *फ़ोन नंबर:* ${phone}\n`;
        if (crop) text += `• *बीज किस्म:* ${crop}\n`;
        if (qty) text += `• *मात्रा:* ${qty} क्विंटल\n`;
        text += `\nकृपया मूल्य दर और गोदाम से डिस्पैच के बारे में विवरण साझा करें। धन्यवाद!`;
      } else {
        text = defaultTextHi;
      }
    } else {
      const defaultTextEn = "Namaste Sibtain Ji / Nav Bharat Impex! I visited your website and would like to enquire about your premium Paddy and Wheat crop seeds.";
      if (name || qty || crop) {
        text = `Namaste Sibtain Ji / Nav Bharat Impex!\n\nI am interested in placing an order enquiry:\n`;
        if (name) text += `• *Name:* ${name}\n`;
        if (phone) text += `• *Phone:* ${phone}\n`;
        if (crop) text += `• *Crop/Variety:* ${crop}\n`;
        if (qty) text += `• *Quantity:* ${qty} Quintal(s)\n`;
        text += `\nPlease share details on pricing and availability. Dhanyawad!`;
      } else {
        text = defaultTextEn;
      }
    }

    const encodedText = encodeURIComponent(text);
    const waUrl = `https://wa.me/${PRIMARY_WHATSAPP}?text=${encodedText}`;
    if (whatsappLink) whatsappLink.setAttribute('href', waUrl);

    return waUrl;
  };

  // Add event listeners to input fields to dynamically update WhatsApp text
  [nameInput, phoneInput, qtyInput, cropInput].forEach(input => {
    if (input) {
      input.addEventListener('input', updateWhatsAppMessage);
      input.addEventListener('change', updateWhatsAppMessage);
    }
  });

  // Initial call to set general message
  updateWhatsAppMessage();

  // Pulse WhatsApp badge initially to attract attention on mobile after 4 seconds
  setTimeout(() => {
    if (whatsappBubble) {
      whatsappBubble.classList.add('show-badge');
      setTimeout(() => {
        whatsappBubble.classList.remove('show-badge');
      }, 6000);
    }
  }, 4000);

  // --- 7. Form Validation & Submission ---

  const showError = (inputElement, messageEn, messageHi) => {
    inputElement.classList.add('error');
    const errorMsgElement = inputElement.nextElementSibling;
    if (errorMsgElement && errorMsgElement.classList.contains('error-message')) {
      errorMsgElement.textContent = currentLang === 'hi' ? messageHi : messageEn;
      errorMsgElement.style.display = 'block';
    }
  };

  const clearError = (inputElement) => {
    if (inputElement) {
      inputElement.classList.remove('error');
      const errorMsgElement = inputElement.nextElementSibling;
      if (errorMsgElement && errorMsgElement.classList.contains('error-message')) {
        errorMsgElement.style.display = 'none';
      }
    }
  };

  // Validate single inputs with localized error statements
  const validateName = () => {
    const val = nameInput.value.trim();
    if (!val) {
      showError(nameInput, "Full Name is required.", "पूरा नाम दर्ज करना अनिवार्य है।");
      return false;
    } else if (val.length < 3) {
      showError(nameInput, "Name must be at least 3 characters.", "नाम कम से कम 3 अक्षरों का होना चाहिए।");
      return false;
    }
    clearError(nameInput);
    return true;
  };

  const validatePhone = () => {
    const val = phoneInput.value.trim();
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!val) {
      showError(phoneInput, "Phone number is required.", "फ़ोन नंबर दर्ज करना अनिवार्य है।");
      return false;
    } else if (!phoneRegex.test(val)) {
      showError(phoneInput, "Please enter a valid 10-digit mobile number.", "कृपया मान्य 10-अंकों का मोबाइल नंबर दर्ज करें।");
      return false;
    }
    clearError(phoneInput);
    return true;
  };

  const validateQty = () => {
    const val = qtyInput.value.trim();
    if (!val) {
      showError(qtyInput, "Quantity is required.", "मात्रा दर्ज करना अनिवार्य है।");
      return false;
    } else if (isNaN(val) || Number(val) <= 0) {
      showError(qtyInput, "Quantity must be a positive number.", "मात्रा शून्य से अधिक होनी चाहिए।");
      return false;
    }
    clearError(qtyInput);
    return true;
  };

  const validateCrop = () => {
    const val = cropInput.value;
    if (!val) {
      showError(cropInput, "Please select a Paddy or Wheat variety.", "कृपया धान या गेहूँ की किस्म का चयन करें।");
      return false;
    }
    clearError(cropInput);
    return true;
  };

  // Real-time error clearance on user input
  if (nameInput) nameInput.addEventListener('input', validateName);
  if (phoneInput) phoneInput.addEventListener('input', validatePhone);
  if (qtyInput) qtyInput.addEventListener('input', validateQty);
  if (cropInput) cropInput.addEventListener('change', validateCrop);

  // Form submit handler
  if (enquiryForm) {
    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const isNameValid = validateName();
      const isPhoneValid = validatePhone();
      const isQtyValid = validateQty();
      const isCropValid = validateCrop();

      if (isNameValid && isPhoneValid && isQtyValid && isCropValid) {
        const waUrl = updateWhatsAppMessage();
        if (btnSuccessWhatsapp) btnSuccessWhatsapp.setAttribute('href', waUrl);
        if (formSuccessCard) formSuccessCard.classList.add('active');

        console.log("Enquiry Form Submitted Successfully:", {
          name: nameInput.value.trim(),
          phone: phoneInput.value.trim(),
          qty: qtyInput.value.trim(),
          crop: cropInput.value
        });
      } else {
        const firstError = document.querySelector('.form-input.error');
        if (firstError) {
          firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
    });
  }

  // Close Success Card Handler
  if (btnCloseSuccess) {
    btnCloseSuccess.addEventListener('click', () => {
      if (formSuccessCard) formSuccessCard.classList.remove('active');
      if (enquiryForm) enquiryForm.reset();
      updateWhatsAppMessage();
    });
  }

  // Set initial language preference on load
  setLanguage(currentLang);

});
