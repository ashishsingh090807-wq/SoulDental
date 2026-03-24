// =====================================================
// SOUL DENTAL - Internationalization (i18n)
// English <-> Telugu Language Switcher
// =====================================================

const translations = {
  en: {
    // NAV
    "nav-home": "Home",
    "nav-about": "About",
    "nav-services": "Services",
    "nav-gallery": "Gallery",
    "nav-reviews": "Reviews",
    "nav-contact": "Contact",
    "nav-book": "📅 Book Appointment",
    "nav-tagline": "Smile · Care · Trust",

    // HERO
    "hero-badge": "⭐ Rated 4.9 / 5 — Manikonda's Top Dental Clinic",
    "hero-title-1": "Your Smile,",
    "hero-title-2": "Our",
    "hero-title-highlight": "Soulful",
    "hero-title-3": "Care",
    "hero-subtitle": "Experience world-class dental care at SOUL Dental — where every patient leaves with a brighter smile and a calmer heart. Trusted by 61+ happy patients across Hyderabad.",
    "hero-cta-book": "📅 Book Appointment",
    "hero-cta-call": "📞 Call Now",
    "hero-stat-rating-label": "Google Rating",
    "hero-stat-patients-label": "Happy Patients",
    "hero-stat-services-label": "Services Offered",
    "hero-float-rating-main": "4.9 / 5 Rating",
    "hero-float-rating-sub": "61+ Google Reviews",
    "hero-float-top-main": "Top Rated Clinic",
    "hero-float-top-sub": "Manikonda, Hyderabad",

    // STATS BAR
    "stats-label-1": "Average Rating",
    "stats-label-2": "Patient Reviews",
    "stats-label-3": "Dental Services",
    "stats-label-4": "Patient Satisfaction",

    // SERVICES SECTION (home preview)
    "services-badge": "🦷 What We Offer",
    "services-title": "Expert Dental Services",
    "services-subtitle": "From routine checkups to advanced procedures, we provide comprehensive dental care with a gentle touch.",
    "service1-title": "Root Canal Treatment",
    "service1-desc": "Pain-free root canal procedures using the latest techniques to save your natural tooth and eliminate infection.",
    "service1-dur": "⏱ 60–90 mins",
    "service1-attr": "✅ Pain-free",
    "service2-title": "Tooth Extraction",
    "service2-desc": "Safe and comfortable tooth removal with expert aftercare guidance to ensure quick and smooth recovery.",
    "service2-dur": "⏱ 30–45 mins",
    "service2-attr": "✅ Gentle",
    "service3-title": "Cosmetic Dentistry",
    "service3-desc": "Smile makeovers including teeth whitening, veneers, and bonding to give you a confident, radiant smile.",
    "service3-dur": "⏱ 45–120 mins",
    "service3-attr": "✅ Stunning results",
    "book-now": "Book Now",
    "view-all-services": "View All Services →",

    // ABOUT PREVIEW
    "about-badge": "👩‍⚕️ About SOUL Dental",
    "about-title": "Where Every Smile Gets Personal Attention",
    "about-desc": "Led by <strong>Dr. Sonika Reddy</strong>, SOUL Dental is built on the foundation of compassionate, transparent, and affordable dental care. We believe every patient deserves to feel safe, heard, and confident in their treatment plan.",
    "about-feat1-title": "Clear Communication",
    "about-feat1-desc": "We explain every step before treatment",
    "about-feat2-title": "Affordable Pricing",
    "about-feat2-desc": "Best services at the lowest rates",
    "about-feat3-title": "Patient Comfort",
    "about-feat3-desc": "Anxiety-free, gentle dental care",
    "about-feat4-title": "Modern Equipment",
    "about-feat4-desc": "State-of-the-art dental technology",
    "pill-lgbtq": "🏳️‍🌈 LGBTQ+ Friendly",
    "pill-women": "♀ Women-Owned Business",
    "learn-more": "Learn More About Us →",

    // REVIEWS
    "reviews-badge": "💬 What Patients Say",
    "reviews-title": "Loved by Our Community",
    "review1-text": "She explains procedures clearly and makes people feel comfortable and confident. Truly one of the best dental experiences I've had.",
    "review2-text": "Excellent experience with Dr. Sonika and her staff. The clinic is clean, modern, and the doctor is incredibly patient and professional.",
    "review3-text": "Best services at the lowest rates! Dr. Sonika is very gentle and makes you feel at ease throughout the entire procedure. Highly recommended!",
    "review-source": "Google Review",
    "read-all-reviews": "Read All Reviews →",

    // MAP / CONTACT
    "map-badge": "📍 Find Us",
    "map-title": "Visit Our Clinic",
    "map-subtitle": "Apple Drop 205, Secretariat Hills, Bharat Nagar, Manikonda, Hyderabad — 500089",
    "get-directions": "🗺 Get Directions",
    "view-contact": "View Contact Info",

    // CTA SECTION
    "cta-title": "Ready to Transform Your Smile?",
    "cta-subtitle": "Book your appointment today and experience the SOUL Dental difference — professional, caring, and affordable.",
    "cta-book": "📅 Book Appointment",
    "cta-call": "📞 090300 39393",

    // FOOTER
    "footer-desc": "Your trusted dental clinic in Manikonda, Hyderabad. We combine expertise with compassion for the best dental experience.",
    "footer-quick-links": "Quick Links",
    "footer-services-title": "Services",
    "footer-contact-title": "Contact Us",
    "footer-copyright": "© 2025 SOUL Dental. All rights reserved.",
    "footer-tagline": "Made with ❤️ for beautiful smiles",

    // PAGE BANNERS
    "banner-about-title": "About SOUL Dental",
    "banner-about-sub": "Where compassion meets clinical excellence",
    "banner-services-title": "Our Dental Services",
    "banner-services-sub": "Comprehensive dental care tailored to your needs",
    "banner-gallery-title": "Our Clinic Gallery",
    "banner-gallery-sub": "A look inside SOUL Dental — modern, clean, and welcoming",
    "banner-reviews-title": "Patient Reviews",
    "banner-reviews-sub": "Real experiences from our happy patients",
    "banner-contact-title": "Contact & Location",
    "banner-contact-sub": "Find us in the heart of Manikonda, Hyderabad",
    "banner-appt-title": "Book Your Appointment",
    "banner-appt-sub": "Fill in your details and we'll confirm your slot right away",

    // CONTACT PAGE
    "contact-badge": "📍 Visit Us",
    "contact-heading": "Get in Touch",
    "contact-address-label": "Address",
    "contact-address": "Apple Drop 205, Secretariat Hills, Bharat Nagar,<br>Ibrahim Bagh, Neknampur, Manikonda,<br>Telangana 500089",
    "copy-address": "📋 Copy Address",
    "contact-phone-label": "Phone",
    "contact-wa-label": "WhatsApp",
    "contact-wa-chat": "Chat with us directly",
    "contact-hours-label": "Business Hours",
    "contact-maps-label": "Google Maps Plus Code",
    "open-maps": "🗺 Open in Google Maps",

    // APPOINTMENT PAGE
    "appt-badge": "📅 Easy Booking",
    "appt-heading": "Schedule Your Visit",
    "appt-desc": "Fill in the form and our team will confirm your appointment via phone or WhatsApp within a few hours.",
    "appt-form-title": "📋 Your Appointment Details",
    "appt-form-sub": "All fields marked * are required. We'll confirm your booking via phone or WhatsApp.",
    "label-name": "Full Name *",
    "label-phone": "Phone Number *",
    "label-email": "Email Address",
    "label-service": "Service Required *",
    "label-date": "Preferred Date *",
    "label-time": "Preferred Time *",
    "label-notes": "Additional Notes / Symptoms",
    "submit-btn": "📅 Confirm Appointment Request",
    "success-title": "Appointment Request Sent!",
    "success-desc": "Thank you! Our team will call or WhatsApp you within 2–3 hours to confirm your appointment. We look forward to seeing you!",

    // ABOUT PAGE
    "about-dr-badge": "👩‍⚕️ Meet Our Doctor",
    "about-dr-title": "Dr. Sonika Reddy",
    "about-dr-p1": "Dr. Sonika Reddy is a passionate and highly skilled dental professional dedicated to providing exceptional oral health care. With a warm, patient-first approach, she makes even the most anxious patients feel comfortable and confident.",
    "about-dr-p2": "As the founder of SOUL Dental, Dr. Sonika has built a practice rooted in trust, transparency, and genuine care. She believes that every patient deserves to understand their treatment fully — which is why she takes the time to explain every step before proceeding.",
    "about-dr-quote": '"Dentistry isn\'t just about teeth — it\'s about giving people the confidence to live their best lives with a smile they love."',
    "about-dr-quote-attr": "— Dr. Sonika Reddy, Founder & Lead Dentist",
    "mission-badge": "🎯 Our Purpose",
    "mission-title": "Mission & Vision",
    "mission-card1-title": "Our Mission",
    "mission-card1-desc": "To deliver affordable, high-quality dental healthcare in a comfortable and welcoming environment.",
    "mission-card2-title": "Our Vision",
    "mission-card2-desc": "To become the most trusted dental clinic in Hyderabad, known for clinical excellence and inclusivity.",
    "mission-card3-title": "Our Values",
    "mission-card3-desc": "Compassion, transparency, affordability, and excellence guide everything we do.",
    "inc-badge": "🌈 Our Commitment",
    "inc-title": "A Safe Space for Everyone",
    "inc-subtitle": "SOUL Dental is proud to be a clinic where every person feels respected, valued, and welcome.",
  },

  te: {
    // NAV
    "nav-home": "హోమ్",
    "nav-about": "మా గురించి",
    "nav-services": "సేవలు",
    "nav-gallery": "గ్యాలరీ",
    "nav-reviews": "సమీక్షలు",
    "nav-contact": "సంప్రదించండి",
    "nav-book": "📅 అపాయింట్‌మెంట్ బుక్ చేయండి",
    "nav-tagline": "చిరునవ్వు · సేవ · నమ్మకం",

    // HERO
    "hero-badge": "⭐ రేటింగ్ 4.9 / 5 — మణికొండలో అగ్రస్థాన దంత క్లినిక్",
    "hero-title-1": "మీ చిరునవ్వు,",
    "hero-title-2": "మా",
    "hero-title-highlight": "మనస్ఫూర్తి",
    "hero-title-3": "సేవ",
    "hero-subtitle": "సౌల్ డెంటల్‌లో అత్యుత్తమ దంత సేవలను అనుభవించండి — ప్రతి రోగి ఉత్సాహకరమైన చిరునవ్వుతో వెళ్తారు. హైదరాబాద్ అంతటా 61+ సంతోషకరమైన రోగులు విశ్వసించారు.",
    "hero-cta-book": "📅 అపాయింట్‌మెంట్ బుక్ చేయండి",
    "hero-cta-call": "📞 ఇప్పుడు కాల్ చేయండి",
    "hero-stat-rating-label": "గూగుల్ రేటింగ్",
    "hero-stat-patients-label": "సంతోషకరమైన రోగులు",
    "hero-stat-services-label": "సేవలు అందించబడ్డాయి",
    "hero-float-rating-main": "4.9 / 5 రేటింగ్",
    "hero-float-rating-sub": "61+ గూగుల్ సమీక్షలు",
    "hero-float-top-main": "అగ్రస్థాన క్లినిక్",
    "hero-float-top-sub": "మణికొండ, హైదరాబాద్",

    // STATS BAR
    "stats-label-1": "సగటు రేటింగ్",
    "stats-label-2": "రోగి సమీక్షలు",
    "stats-label-3": "దంత సేవలు",
    "stats-label-4": "రోగి సంతృప్తి",

    // SERVICES SECTION
    "services-badge": "🦷 మేము అందించేవి",
    "services-title": "నిపుణ దంత సేవలు",
    "services-subtitle": "రొటీన్ తనిఖీల నుండి అధునాతన విధానాల వరకు, మేము సున్నిత స్పర్శతో సమగ్ర దంత సేవను అందిస్తాము.",
    "service1-title": "రూట్ కెనాల్ చికిత్స",
    "service1-desc": "మీ సహజ దంతాన్ని కాపాడటానికి మరియు ఇన్ఫెక్షన్ తొలగించడానికి తాజా సాంకేతికతలతో నొప్పిలేని విధానాలు.",
    "service1-dur": "⏱ 60–90 నిమిషాలు",
    "service1-attr": "✅ నొప్పిలేని",
    "service2-title": "దంత తొలగింపు",
    "service2-desc": "నిపుణ తర్వాత సంరక్షణతో సురక్షితమైన మరియు సుఖకరమైన దంత తొలగింపు.",
    "service2-dur": "⏱ 30–45 నిమిషాలు",
    "service2-attr": "✅ సున్నితంగా",
    "service3-title": "కాస్మెటిక్ డెంటిస్ట్రీ",
    "service3-desc": "దంత తెలుపు, వెనీర్లు మరియు బాండింగ్‌తో స్మైల్ మేకోవర్లు — మీకు నమ్మకమైన చిరునవ్వు ఇవ్వడానికి.",
    "service3-dur": "⏱ 45–120 నిమిషాలు",
    "service3-attr": "✅ అద్భుతమైన ఫలితాలు",
    "book-now": "ఇప్పుడు బుక్ చేయండి",
    "view-all-services": "అన్ని సేవలు చూడండి →",

    // ABOUT PREVIEW
    "about-badge": "👩‍⚕️ సౌల్ డెంటల్ గురించి",
    "about-title": "ప్రతి చిరునవ్వుకు వ్యక్తిగత శ్రద్ధ",
    "about-desc": "<strong>డా. సోనికా రెడ్డి</strong> నేతృత్వంలో, సౌల్ డెంటల్ కరుణ, పారదర్శకత మరియు సాధ్యమైన ధరలతో నిర్మించబడింది. ప్రతి రోగి సురక్షితంగా, వినబడినట్లు మరియు చికిత్స ప్రణాళికలో నమ్మకంగా అనుభవించాలని మేము విశ్వసిస్తాము.",
    "about-feat1-title": "స్పష్టమైన సంభాషణ",
    "about-feat1-desc": "చికిత్సకు ముందు ప్రతి దశనూ వివరిస్తాం",
    "about-feat2-title": "సాధ్యమైన ధరలు",
    "about-feat2-desc": "అత్యల్ప ధరలకు అత్యుత్తమ సేవలు",
    "about-feat3-title": "రోగి సౌకర్యం",
    "about-feat3-desc": "ఆందోళన లేని, సున్నిత దంత సేవ",
    "about-feat4-title": "ఆధునిక పరికరాలు",
    "about-feat4-desc": "అత్యాధునిక దంత సాంకేతికత",
    "pill-lgbtq": "🏳️‍🌈 LGBTQ+ స్నేహపూర్వక",
    "pill-women": "♀ మహిళా యాజమాన్య వ్యాపారం",
    "learn-more": "మా గురించి మరింత తెలుసుకోండి →",

    // REVIEWS
    "reviews-badge": "💬 రోగులు ఏమి చెప్పారు",
    "reviews-title": "మా సమాజం ఇష్టపడుతోంది",
    "review1-text": "ఆమె విధానాలను స్పష్టంగా వివరిస్తుంది మరియు ప్రజలను సుఖంగా మరియు నమ్మకంగా అనుభవింపజేస్తుంది. నేను పొందిన అత్యుత్తమ దంత అనుభవాలలో ఒకటి.",
    "review2-text": "డా. సోనికా మరియు ఆమె సిబ్బందితో అద్భుతమైన అనుభవం. క్లినిక్ శుభ్రంగా, ఆధునికంగా ఉంది, డాక్టర్ చాలా ఓపికగా మరియు వృత్తిపరంగా ఉన్నారు.",
    "review3-text": "అత్యల్ప ధరలకు అత్యుత్తమ సేవలు! డా. సోనికా చాలా సున్నితంగా ఉంటారు మరియు మొత్తం విధానంలో మిమ్మల్ని సుఖంగా అనుభవింపజేస్తారు.",
    "review-source": "గూగుల్ సమీక్ష",
    "read-all-reviews": "అన్ని సమీక్షలు చదవండి →",

    // MAP / CONTACT
    "map-badge": "📍 మాకు సందర్శించండి",
    "map-title": "మా క్లినిక్‌ను సందర్శించండి",
    "map-subtitle": "యాపిల్ డ్రాప్ 205, సెక్రటేరియట్ హిల్స్, భారత్ నగర్, మణికొండ, హైదరాబాద్ — 500089",
    "get-directions": "🗺 దిశలు పొందండి",
    "view-contact": "సంప్రదింపు సమాచారం చూడండి",

    // CTA SECTION
    "cta-title": "మీ చిరునవ్వును మార్చుకోవడానికి సిద్ధంగా ఉన్నారా?",
    "cta-subtitle": "ఈరోజే మీ అపాయింట్‌మెంట్ బుక్ చేసుకోండి — వృత్తిపరమైన, శ్రద్ధగల మరియు సాధ్యమైన సేవ.",
    "cta-book": "📅 అపాయింట్‌మెంట్ బుక్ చేయండి",
    "cta-call": "📞 090300 39393",

    // FOOTER
    "footer-desc": "మణికొండ, హైదరాబాద్‌లో మీ విశ్వసనీయ దంత క్లినిక్. అత్యుత్తమ అనుభవం కోసం నైపుణ్యాన్ని కరుణతో మిళితం చేస్తాం.",
    "footer-quick-links": "త్వరిత లింక్‌లు",
    "footer-services-title": "సేవలు",
    "footer-contact-title": "మాతో సంప్రదించండి",
    "footer-copyright": "© 2025 సౌల్ డెంటల్. అన్ని హక్కులు రిజర్వ్ చేయబడ్డాయి.",
    "footer-tagline": "అందమైన చిరునవ్వుల కోసం ❤️తో నిర్మించబడింది",

    // PAGE BANNERS
    "banner-about-title": "సౌల్ డెంటల్ గురించి",
    "banner-about-sub": "కరుణ వైద్య నైపుణ్యంతో కలిసే చోట",
    "banner-services-title": "మా దంత సేవలు",
    "banner-services-sub": "మీ అవసరాలకు అనుగుణంగా సమగ్ర దంత సేవ",
    "banner-gallery-title": "మా క్లినిక్ గ్యాలరీ",
    "banner-gallery-sub": "సౌల్ డెంటల్ లోపలికి ఒక చూపు — ఆధునిక, శుభ్రమైన మరియు స్వాగతపూర్వక",
    "banner-reviews-title": "రోగి సమీక్షలు",
    "banner-reviews-sub": "మా సంతోషకరమైన రోగుల నిజమైన అనుభవాలు",
    "banner-contact-title": "సంప్రదింపు & స్థానం",
    "banner-contact-sub": "మణికొండ, హైదరాబాద్ హృదయంలో మాకు సందర్శించండి",
    "banner-appt-title": "మీ అపాయింట్‌మెంట్ బుక్ చేయండి",
    "banner-appt-sub": "మీ వివరాలు నింపండి, మేము వెంటనే మీ స్లాట్‌ని నిర్ధారిస్తాం",

    // CONTACT PAGE
    "contact-badge": "📍 మాకు సందర్శించండి",
    "contact-heading": "మాతో సంప్రదించండి",
    "contact-address-label": "చిరునామా",
    "contact-address": "యాపిల్ డ్రాప్ 205, సెక్రటేరియట్ హిల్స్, భారత్ నగర్,<br>ఇబ్రహీం బాగ్, నెక్నాంపూర్, మణికొండ,<br>తెలంగాణ 500089",
    "copy-address": "📋 చిరునామా కాపీ చేయండి",
    "contact-phone-label": "ఫోన్",
    "contact-wa-label": "వాట్సాప్",
    "contact-wa-chat": "మాతో నేరుగా చాట్ చేయండి",
    "contact-hours-label": "వ్యాపార గంటలు",
    "contact-maps-label": "గూగుల్ మ్యాప్స్ ప్లస్ కోడ్",
    "open-maps": "🗺 గూగుల్ మ్యాప్స్‌లో తెరవండి",

    // APPOINTMENT PAGE
    "appt-badge": "📅 సులభమైన బుకింగ్",
    "appt-heading": "మీ సందర్శన షెడ్యూల్ చేయండి",
    "appt-desc": "ఫారమ్ నింపండి, మా బృందం కొన్ని గంటల్లో ఫోన్ లేదా వాట్సాప్ ద్వారా మీ అపాయింట్‌మెంట్‌ను నిర్ధారిస్తుంది.",
    "appt-form-title": "📋 మీ అపాయింట్‌మెంట్ వివరాలు",
    "appt-form-sub": "* గుర్తించిన అన్ని ఫీల్డ్‌లు అవసరం. మేము ఫోన్ లేదా వాట్సాప్ ద్వారా నిర్ధారిస్తాము.",
    "label-name": "పూర్తి పేరు *",
    "label-phone": "ఫోన్ నంబర్ *",
    "label-email": "ఇమెయిల్ చిరునామా",
    "label-service": "అవసరమైన సేవ *",
    "label-date": "ఇష్టపడే తేదీ *",
    "label-time": "ఇష్టపడే సమయం *",
    "label-notes": "అదనపు గమనికలు / లక్షణాలు",
    "submit-btn": "📅 అపాయింట్‌మెంట్ అభ్యర్థన నిర్ధారించండి",
    "success-title": "అపాయింట్‌మెంట్ అభ్యర్థన పంపబడింది!",
    "success-desc": "ధన్యవాదాలు! మా బృందం మీ అపాయింట్‌మెంట్‌ను నిర్ధారించడానికి 2–3 గంటల్లో కాల్ చేస్తుంది లేదా వాట్సాప్ పంపుతుంది.",

    // ABOUT PAGE
    "about-dr-badge": "👩‍⚕️ మా డాక్టర్‌ని కలవండి",
    "about-dr-title": "డా. సోనికా రెడ్డి",
    "about-dr-p1": "డా. సోనికా రెడ్డి అసాధారణ దంత ఆరోగ్య సేవ అందించడానికి అంకితభావంతో ఉన్న నిష్ణాత దంత నిపుణురాలు. వెచ్చని, రోగి-ఆధారిత విధానంతో, ఆమె అత్యంత ఆందోళన గల రోగులనైనా సుఖంగా అనుభవింపజేస్తుంది.",
    "about-dr-p2": "సౌల్ డెంటల్ వ్యవస్థాపకురాలిగా, డా. సోనికా నమ్మకం, పారదర్శకత మరియు నిజమైన శ్రద్ధపై ఆధారపడిన వ్యవహారాన్ని నిర్మించారు.",
    "about-dr-quote": '"దంతవైద్యం కేవలం దంతాల గురించి కాదు — ప్రజలకు వారు ప్రేమించే చిరునవ్వుతో జీవించే నమ్మకం ఇవ్వడం."',
    "about-dr-quote-attr": "— డా. సోనికా రెడ్డి, వ్యవస్థాపకురాలు & ప్రధాన దంత వైద్యురాలు",
    "mission-badge": "🎯 మా లక్ష్యం",
    "mission-title": "మిషన్ & విజన్",
    "mission-card1-title": "మా మిషన్",
    "mission-card1-desc": "సుఖకరమైన వాతావరణంలో సాధ్యమైన, అధిక-నాణ్యత దంత ఆరోగ్య సేవను అందించడం.",
    "mission-card2-title": "మా విజన్",
    "mission-card2-desc": "వైద్య శ్రేష్ఠత మరియు సమగ్రతకు పేరుపొందిన హైదరాబాద్‌లో అత్యంత విశ్వసనీయ దంత క్లినిక్ అవ్వడం.",
    "mission-card3-title": "మా విలువలు",
    "mission-card3-desc": "కరుణ, పారదర్శకత, సాధ్యత మరియు శ్రేష్ఠత మా అన్నింటినీ నడిపిస్తాయి.",
    "inc-badge": "🌈 మా నిబద్ధత",
    "inc-title": "అందరికీ సురక్షిత స్థలం",
    "inc-subtitle": "సౌల్ డెంటల్ ప్రతి వ్యక్తి గౌరవించబడి, విలువైనది మరియు స్వాగతించబడే క్లినిక్ అని గర్విస్తోంది.",
  }
};

// ---- Language Engine ----
const DEFAULT_LANG = 'en';

function getCurrentLang() {
  return localStorage.getItem('soul_lang') || DEFAULT_LANG;
}

function setLang(lang) {
  localStorage.setItem('soul_lang', lang);
  applyLang(lang);
  updateToggleUI(lang);
}

function applyLang(lang) {
  const t = translations[lang] || translations[DEFAULT_LANG];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) {
      // Use innerHTML for entries with HTML tags, textContent otherwise
      if (t[key].includes('<')) {
        el.innerHTML = t[key];
      } else {
        el.textContent = t[key];
      }
    }
  });
  // Update lang attribute on html element
  document.documentElement.lang = lang === 'te' ? 'te' : 'en';
}

function updateToggleUI(lang) {
  const btn = document.getElementById('lang-toggle');
  if (!btn) return;
  if (lang === 'te') {
    btn.innerHTML = '<span class="lang-active">తె</span> | <span class="lang-inactive">EN</span>';
  } else {
    btn.innerHTML = '<span class="lang-inactive">తె</span> | <span class="lang-active">EN</span>';
  }
}

function toggleLang() {
  const current = getCurrentLang();
  setLang(current === 'en' ? 'te' : 'en');
}

// Auto-apply on page load
document.addEventListener('DOMContentLoaded', () => {
  const lang = getCurrentLang();
  applyLang(lang);
  updateToggleUI(lang);
});
