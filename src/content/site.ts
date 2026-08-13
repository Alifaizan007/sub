import type { LocalizedText } from "@/lib/i18n";

const L = (bn: string, en: string, hi: string): LocalizedText => ({ bn, en, hi });

export const site = {
  nameBn: "মহেশতলা কানেক্ট",
  nameEn: "Maheshtala Connect",
  person: L("শুভাশিস দাস", "Subhasis Das", "शुभाशीष दास"),
  role: L(
    "বিধায়ক, মহেশতলা বিধানসভা কেন্দ্র",
    "MLA, Maheshtala Assembly Constituency",
    "विधायक, महेशतला विधानसभा क्षेत्र",
  ),
  constituency: L(
    "মহেশতলা, দক্ষিণ ২৪ পরগনা",
    "Maheshtala, South 24 Parganas",
    "महेशतला, दक्षिण 24 परगना",
  ),
  office: L(
    "কার্যালয়ের নিশ্চিত ঠিকানা প্রকাশের আগে অনুমোদন প্রয়োজন",
    "Exact office address requires approval before publication",
    "कार्यालय का सही पता प्रकाशित करने से पहले अनुमोदन आवश्यक है",
  ),
  hours: L(
    "অনুমোদনের পরে জনসাক্ষাতের সময় প্রকাশ করা হবে",
    "Public meeting hours will be published after approval",
    "अनुमोदन के बाद जनसंपर्क का समय प्रकाशित किया जाएगा",
  ),
  phone: "",
  email: "",
  disclaimer: L(
    "মহেশতলা কানেক্ট একটি বেসরকারিভাবে পরিচালিত জনতথ্য ও কমিউনিটি-সংযোগ প্ল্যাটফর্ম। এটি ভারত সরকার, পশ্চিমবঙ্গ সরকার, পৌরসভা, পুলিশ বা কোনও জরুরি অভিযোগ পোর্টাল নয়। তথ্য অবশ্যই সংযুক্ত সরকারি সূত্র থেকে যাচাই করে নিন।",
    "Maheshtala Connect is a privately managed public-information and community-connect platform. It is not an official Government of India, Government of West Bengal, municipal, police or emergency grievance portal. Information should be verified through the linked official sources.",
    "महेशतला कनेक्ट एक निजी रूप से संचालित जन-सूचना और सामुदायिक संपर्क मंच है। यह भारत सरकार, पश्चिम बंगाल सरकार, नगरपालिका, पुलिस या किसी आपातकालीन शिकायत पोर्टल का आधिकारिक मंच नहीं है। कृपया जानकारी संलग्न आधिकारिक स्रोतों से सत्यापित करें।",
  ),
  concernNotice: L(
    "এই ফর্মটি যোগাযোগ দলকে জনসাধারণের সামগ্রিক উদ্বেগ বুঝতে সাহায্য করে। এটি কোনও সরকারি, পুলিশ বা জরুরি অভিযোগ নথিভুক্ত করে না এবং কোনও পদক্ষেপ বা সমাধানের নিশ্চয়তা দেয় না। জরুরি বা আনুষ্ঠানিক বিষয়ের জন্য নীচের সরকারি লিঙ্ক ব্যবহার করে সংশ্লিষ্ট কর্তৃপক্ষের সঙ্গে যোগাযোগ করুন।",
    "This form helps the communication team understand broad public concerns. It does not register an official government, police or emergency complaint and does not guarantee action or resolution. For urgent or formal matters, please contact the appropriate authority using the official links provided.",
    "यह फ़ॉर्म संचार टीम को व्यापक सार्वजनिक चिंताओं को समझने में मदद करता है। यह किसी सरकारी, पुलिस या आपातकालीन शिकायत को दर्ज नहीं करता और किसी कार्रवाई या समाधान की गारंटी नहीं देता। अत्यावश्यक या औपचारिक मामलों के लिए नीचे दिए गए आधिकारिक लिंक का उपयोग करें।",
  ),
  social: [
    { label: "Facebook", href: "https://www.facebook.com/subhasis.das.7/" },
    { label: "Instagram", href: "https://www.instagram.com/__subhasisdas__/" },
    { label: "Official AITC profile", href: "https://aitcofficial.org/member/subhasis-das/" },
  ],
};

export const nav: { to: string; label: LocalizedText }[] = [
  { to: "/", label: L("প্রথম পাতা", "Home", "मुख पृष्ठ") },
  { to: "/about", label: L("পরিচিতি", "About", "परिचय") },
  { to: "/work", label: L("কাজ ও আপডেট", "Work & Updates", "कार्य और अपडेट") },
  { to: "/maheshtala", label: L("মহেশতলা", "Maheshtala", "महेशतला") },
  { to: "/community", label: L("কমিউনিটি", "Community", "समुदाय") },
  { to: "/events", label: L("অনুষ্ঠান", "Events", "कार्यक्रम") },
  { to: "/public-information", label: L("জনতথ্য", "Public Information", "जन सूचना") },
  { to: "/concern", label: L("আপনার কথা", "Share a Concern", "अपनी बात कहें") },
  { to: "/media", label: L("মিডিয়া", "Media", "मीडिया") },
  { to: "/contact", label: L("যোগাযোগ", "Contact", "संपर्क") },
];

export const ui = {
  skip: L("মূল বিষয়বস্তুতে যান", "Skip to content", "मुख्य सामग्री पर जाएँ"),
  menu: L("মেনু", "Menu", "मेन्यू"),
  close: L("বন্ধ করুন", "Close", "बंद करें"),
  language: L("ভাষা", "Language", "भाषा"),
  viewSource: L("সূত্র দেখুন", "View source", "स्रोत देखें"),
  lastUpdated: L("সর্বশেষ হালনাগাদ", "Last updated", "अंतिम अद्यतन"),
  requestCorrection: L("সংশোধনের অনুরোধ", "Request a correction", "सुधार का अनुरोध"),
  readMore: L("বিস্তারিত পড়ুন", "Read more", "और पढ़ें"),
  all: L("সব", "All", "सभी"),
  search: L("খুঁজুন", "Search", "खोजें"),
  noResults: L("কোনও ফল পাওয়া যায়নি।", "No results found.", "कोई परिणाम नहीं मिला।"),
  loading: L("লোড হচ্ছে…", "Loading…", "लोड हो रहा है…"),
  submit: L("জমা দিন", "Submit", "जमा करें"),
  officialLink: L("সরকারি ওয়েবসাইট", "Official website", "आधिकारिक वेबसाइट"),
  externalNote: L(
    "সরকারি ওয়েবসাইট — নতুন ট্যাবে খুলবে",
    "Official website — opens in a new tab",
    "आधिकारिक वेबसाइट — नए टैब में खुलेगी",
  ),
  interested: L("আমি আগ্রহী", "I'm interested", "मुझे रुचि है"),
  eventNotice: L(
    "আগ্রহ জানালে কোনও সাক্ষাৎ, আসন বা ব্যক্তিগত বৈঠকের নিশ্চয়তা দেওয়া হয় না।",
    "Submitting interest does not guarantee an appointment, seat or personal meeting.",
    "रुचि दर्ज करने से किसी भेंट, सीट या व्यक्तिगत बैठक की गारंटी नहीं मिलती।",
  ),
};

export const hero = {
  headline: L(
    "মহেশতলার কথা, মহেশতলার ভবিষ্যৎ।",
    "মহেশতলার কথা, মহেশতলার ভবিষ্যৎ।",
    "মহেশতলার কথা, মহেশতলার ভবিষ্যৎ।",
  ),
  caption: L(
    "মানুষ, স্থান ও জনপ্রতিনিধির মধ্যে একটি ডিজিটাল সেতু।",
    "A digital bridge between people, place and public leadership.",
    "लोगों, स्थान और जनप्रतिनिधि के बीच एक डिजिटल सेतु।",
  ),
  support: L(
    "বাংলার সংস্কৃতি, সমাজ ও জনজীবনে প্রোথিত একটি সমসাময়িক ডিজিটাল সেতু।",
    "A contemporary digital bridge rooted in Bengal's culture, community and public life.",
    "बंगाल की संस्कृति, समाज और जनजीवन में निहित एक समकालीन डिजिटल सेतु।",
  ),
  ctas: [
    { to: "/about", label: L("যাত্রাপথ দেখুন", "Explore the journey", "यात्रा देखें") },
    {
      to: "/public-information",
      label: L("জনতথ্য দেখুন", "View public information", "जन सूचना देखें"),
    },
    { to: "/contact", label: L("যুক্ত থাকুন", "Stay connected", "जुड़े रहें") },
  ],
};

export const electionFacts = [
  {
    label: L("বিধানসভা কেন্দ্র", "Assembly constituency", "विधानसभा क्षेत्र"),
    value: L("মহেশতলা (১৫৫)", "Maheshtala (155)", "महेशतला (155)"),
    source: "https://results.eci.gov.in/ResultAcGenMay2026/ConstituencywiseS25155.htm",
  },
  {
    label: L("প্রাপ্ত ভোট", "Votes received", "प्राप्त मत"),
    value: L("১,১৬,৮১১", "116,811", "1,16,811"),
    source: "https://results.eci.gov.in/ResultAcGenMay2026/ConstituencywiseS25155.htm",
  },
  {
    label: L("জয়ের ব্যবধান", "Victory margin", "जीत का अंतर"),
    value: L("৩২,৯১৩", "32,913", "32,913"),
    source: "https://results.eci.gov.in/ResultAcGenMay2026/ConstituencywiseS25155.htm",
  },
];

export type JourneyItem = {
  year: string;
  title: LocalizedText;
  body: LocalizedText;
  source: string;
};

export const journey: JourneyItem[] = [
  {
    year: "2015",
    title: L(
      "ওয়ার্ড স্তরে সাংগঠনিক দায়িত্ব",
      "Ward-level organisational responsibility",
      "वार्ड स्तर की संगठनात्मक ज़िम्मेदारी",
    ),
    body: L(
      "১৬ নম্বর ওয়ার্ডে সাংগঠনিক দায়িত্ব নিয়ে স্থানীয় স্তরে কাজ।",
      "Worked at the local level with organisational responsibility in Ward 16.",
      "वार्ड 16 में संगठनात्मक ज़िम्मेदारी के साथ स्थानीय स्तर पर कार्य।",
    ),
    source: "https://aitcofficial.org/member/subhasis-das/",
  },
  {
    year: "2017",
    title: L(
      "জোন স্তরে সাংগঠনিক কাজ",
      "Organisational work at zone level",
      "ज़ोन स्तर पर संगठनात्मक कार्य",
    ),
    body: L(
      "একাধিক ওয়ার্ডের সঙ্গে সমন্বয় করে জোন স্তরে সাংগঠনিক দায়িত্ব পালন।",
      "Coordinated across several wards while serving in a zone-level organisational role.",
      "कई वार्डों के बीच समन्वय करते हुए ज़ोन स्तर की संगठनात्मक भूमिका निभाई।",
    ),
    source: "https://aitcofficial.org/member/subhasis-das/",
  },
  {
    year: "2022",
    title: L(
      "পৌর প্রতিনিধি হিসেবে নির্বাচিত",
      "Elected as a municipal representative",
      "नगर प्रतिनिधि के रूप में निर्वाचित",
    ),
    body: L(
      "২২ নম্বর ওয়ার্ডের কাউন্সিলর হিসেবে নির্বাচিত হয়ে পৌর স্তরে প্রতিনিধিত্ব।",
      "Elected councillor for Ward 22, taking on municipal-level representation.",
      "वार्ड 22 के पार्षद के रूप में निर्वाचित होकर नगरपालिका स्तर पर प्रतिनिधित्व।",
    ),
    source: "https://aitcofficial.org/member/subhasis-das/",
  },
  {
    year: "2023",
    title: L(
      "মহেশতলা বিধানসভা পর্যবেক্ষক",
      "Maheshtala Assembly observer",
      "महेशतला विधानसभा पर्यवेक्षक",
    ),
    body: L(
      "বিধানসভা কেন্দ্রের বিভিন্ন ওয়ার্ডের সঙ্গে সমন্বয়ের দায়িত্ব।",
      "Entrusted with coordination across wards in the Assembly constituency.",
      "विधानसभा क्षेत्र के विभिन्न वार्डों के बीच समन्वय की ज़िम्मेदारी।",
    ),
    source: "https://aitcofficial.org/member/subhasis-das/",
  },
  {
    year: "2026",
    title: L(
      "মহেশতলার বিধায়ক নির্বাচিত",
      "Elected MLA for Maheshtala",
      "महेशतला के विधायक निर्वाचित",
    ),
    body: L(
      "১,১৬,৮১১ ভোট পেয়ে ৩২,৯১৩ ভোটের ব্যবধানে মহেশতলা বিধানসভা কেন্দ্র থেকে নির্বাচিত।",
      "Elected from Maheshtala with 116,811 votes and a victory margin of 32,913.",
      "1,16,811 मत प्राप्त कर 32,913 मतों के अंतर से महेशतला से निर्वाचित।",
    ),
    source: "https://results.eci.gov.in/ResultAcGenMay2026/ConstituencywiseS25155.htm",
  },
];

export const workCategories = [
  { id: "roads", label: L("রাস্তা ও পরিকাঠামো", "Roads & Infrastructure", "सड़क और अवसंरचना") },
  { id: "water", label: L("জল ও নিকাশি", "Water & Sanitation", "जल और स्वच्छता") },
  { id: "health", label: L("স্বাস্থ্য", "Health", "स्वास्थ्य") },
  { id: "education", label: L("শিক্ষা", "Education", "शिक्षा") },
  { id: "youth", label: L("যুব ও দক্ষতা", "Youth & Skills", "युवा और कौशल") },
  { id: "welfare", label: L("সমাজকল্যাণ", "Community Welfare", "सामुदायिक कल्याण") },
  { id: "environment", label: L("পরিবেশ", "Environment", "पर्यावरण") },
  { id: "assembly", label: L("বিধানসভার কাজ", "Assembly Activity", "विधानसभा गतिविधि") },
] as const;

export type WorkStatus = "announced" | "in_progress" | "completed" | "awaited";

export const workStatuses: Record<WorkStatus, LocalizedText> = {
  announced: L("ঘোষিত", "Announced", "घोषित"),
  in_progress: L("চলমান", "In Progress", "प्रगति पर"),
  completed: L("সম্পন্ন", "Completed", "पूर्ण"),
  awaited: L("তথ্যের অপেক্ষায়", "Information Awaited", "जानकारी प्रतीक्षित"),
};

export type WorkItem = {
  slug: string;
  category: (typeof workCategories)[number]["id"];
  ward: string;
  status: WorkStatus;
  title: LocalizedText;
  summary: LocalizedText;
  detail: LocalizedText;
  authority: LocalizedText;
  officeRole: LocalizedText;
  source: string;
  updated: string;
};

export const workItems: WorkItem[] = [
  {
    slug: "budge-budge-trunk-road-resurfacing",
    category: "roads",
    ward: "Ward 12",
    status: "in_progress",
    title: L(
      "বজবজ ট্রাঙ্ক রোডের একাংশ সংস্কার",
      "Resurfacing a stretch of Budge Budge Trunk Road",
      "बजबज ट्रंक रोड के हिस्से का पुनर्निर्माण",
    ),
    summary: L(
      "১.২ কিমি অংশে পিচ ঢালাই ও নিকাশি নালা মেরামতের কাজ চলছে।",
      "Bitumen resurfacing and drain repair under way along a 1.2 km stretch.",
      "1.2 किमी हिस्से में बिटुमेन पुनर्सतहीकरण और नाली मरम्मत जारी।",
    ),
    detail: L(
      "কাজটি পৌরসভার পূর্ত বিভাগের তত্ত্বাবধানে চলছে। বিধায়ক কার্যালয় স্থানীয় বাসিন্দাদের জানানো অসুবিধা সংশ্লিষ্ট দপ্তরে পাঠিয়েছে এবং অগ্রগতি সংক্রান্ত তথ্য প্রকাশ করছে।",
      "The work is supervised by the municipal public works department. The MLA office forwarded resident-reported difficulties to the department and publishes progress information as it is shared.",
      "यह कार्य नगरपालिका के लोक निर्माण विभाग की देखरेख में है। विधायक कार्यालय ने निवासियों द्वारा बताई गई कठिनाइयाँ विभाग को भेजी हैं और प्रगति की जानकारी प्रकाशित करता है।",
    ),
    authority: L("মহেশতলা পৌরসভা", "Maheshtala Municipality", "महेशतला नगरपालिका"),
    officeRole: L(
      "বিষয়টি দপ্তরে উত্থাপন ও অগ্রগতি প্রকাশ",
      "Raised with the department; publishes progress",
      "विभाग के समक्ष उठाया; प्रगति प्रकाशित",
    ),
    source: "https://www.wbdma.gov.in/",
    updated: "2026-06-18",
  },
  {
    slug: "ward-9-drinking-water-line",
    category: "water",
    ward: "Ward 9",
    status: "announced",
    title: L(
      "৯ নম্বর ওয়ার্ডে নতুন পানীয় জলের লাইন",
      "New drinking water line in Ward 9",
      "वार्ड 9 में नई पेयजल लाइन",
    ),
    summary: L(
      "পৌরসভার ঘোষণা অনুযায়ী নতুন সরবরাহ লাইনের কাজ পরিকল্পনার পর্যায়ে।",
      "As announced by the municipality, a new supply line is at the planning stage.",
      "नगरपालिका की घोषणा के अनुसार नई आपूर्ति लाइन योजना चरण में है।",
    ),
    detail: L(
      "ঘোষণাটি পৌরসভার প্রকাশিত তথ্যের ভিত্তিতে। কাজের সময়সূচি চূড়ান্ত হলে এখানে হালনাগাদ করা হবে।",
      "The announcement is based on information published by the municipality. Timelines will be updated here once finalised.",
      "यह घोषणा नगरपालिका द्वारा प्रकाशित जानकारी पर आधारित है। समय-सीमा तय होने पर यहाँ अद्यतन किया जाएगा।",
    ),
    authority: L(
      "পৌরসভা জল সরবরাহ বিভাগ",
      "Municipal water supply department",
      "नगरपालिका जल आपूर्ति विभाग",
    ),
    officeRole: L(
      "তথ্য প্রকাশ ও স্থানীয় মতামত সংগ্রহ",
      "Publishing information and collecting local feedback",
      "जानकारी प्रकाशित करना और स्थानीय प्रतिक्रिया एकत्र करना",
    ),
    source: "https://www.wbphed.gov.in/",
    updated: "2026-05-02",
  },
  {
    slug: "primary-health-camp-series",
    category: "health",
    ward: "Multiple wards",
    status: "completed",
    title: L(
      "প্রাথমিক স্বাস্থ্য শিবির শৃঙ্খলা",
      "Series of primary health camps",
      "प्राथमिक स्वास्थ्य शिविर शृंखला",
    ),
    summary: L(
      "স্থানীয় স্বাস্থ্যকর্মীদের সহায়তায় সাধারণ পরীক্ষার শিবির সম্পন্ন হয়েছে।",
      "General screening camps were completed with local health workers.",
      "स्थानीय स्वास्थ्यकर्मियों के सहयोग से सामान्य जाँच शिविर पूर्ण हुए।",
    ),
    detail: L(
      "শিবিরগুলি স্থানীয় স্বাস্থ্যকেন্দ্রের সমন্বয়ে আয়োজিত। অংশগ্রহণকারীর কোনও ব্যক্তিগত তথ্য এখানে প্রকাশ করা হয় না।",
      "Camps were organised in coordination with local health centres. No participant's personal information is published here.",
      "शिविर स्थानीय स्वास्थ्य केंद्रों के समन्वय से आयोजित हुए। किसी प्रतिभागी की व्यक्तिगत जानकारी यहाँ प्रकाशित नहीं की जाती।",
    ),
    authority: L("জেলা স্বাস্থ্য দপ্তর", "District health department", "ज़िला स्वास्थ्य विभाग"),
    officeRole: L(
      "আয়োজনে সহযোগিতা ও প্রচার",
      "Supported organisation and outreach",
      "आयोजन और प्रचार में सहयोग",
    ),
    source: "https://www.wbhealth.gov.in/",
    updated: "2026-03-21",
  },
  {
    slug: "school-library-support",
    category: "education",
    ward: "Ward 21",
    status: "in_progress",
    title: L(
      "স্কুল গ্রন্থাগারে বাংলা বইয়ের সংগ্রহ",
      "Bengali book collection for a school library",
      "स्कूल पुस्तकालय के लिए बांग्ला पुस्तक संग्रह",
    ),
    summary: L(
      "স্থানীয় বিদ্যালয়ের গ্রন্থাগারে বাংলা সাহিত্যের সংগ্রহ বাড়ানোর উদ্যোগ।",
      "An initiative to expand the Bengali literature collection at a local school library.",
      "स्थानीय विद्यालय पुस्तकालय में बांग्ला साहित्य संग्रह बढ़ाने की पहल।",
    ),
    detail: L(
      "বিদ্যালয় কর্তৃপক্ষের অনুমোদন সাপেক্ষে বই সংগ্রহ চলছে। তালিকা প্রকাশ করা হবে।",
      "Books are being collected with the school authority's approval. The list will be published.",
      "विद्यालय प्रशासन की स्वीकृति से पुस्तकें एकत्र की जा रही हैं। सूची प्रकाशित की जाएगी।",
    ),
    authority: L("বিদ্যালয় পরিচালন সমিতি", "School managing committee", "विद्यालय प्रबंधन समिति"),
    officeRole: L(
      "সমন্বয় ও তথ্য প্রকাশ",
      "Coordination and information sharing",
      "समन्वय और सूचना साझा करना",
    ),
    source: "https://banglarshiksha.gov.in/",
    updated: "2026-07-09",
  },
  {
    slug: "youth-skill-workshop",
    category: "youth",
    ward: "Ward 4",
    status: "announced",
    title: L(
      "যুবদের জন্য দক্ষতা কর্মশালা",
      "Skills workshop for young residents",
      "युवाओं के लिए कौशल कार्यशाला",
    ),
    summary: L(
      "কম্পিউটার ও যোগাযোগ দক্ষতা বিষয়ে বিনামূল্যে কর্মশালার ঘোষণা।",
      "A free workshop on computer and communication skills has been announced.",
      "कंप्यूटर और संचार कौशल पर निःशुल्क कार्यशाला की घोषणा।",
    ),
    detail: L(
      "নিবন্ধনের বিবরণ অনুষ্ঠান পাতায় প্রকাশ করা হবে। আসন সংখ্যা সীমিত।",
      "Registration details will be published on the events page. Seats are limited.",
      "पंजीकरण विवरण कार्यक्रम पृष्ठ पर प्रकाशित होंगे। सीटें सीमित हैं।",
    ),
    authority: L(
      "রাজ্য দক্ষতা উন্নয়ন মিশন",
      "State skill development mission",
      "राज्य कौशल विकास मिशन",
    ),
    officeRole: L(
      "স্থান ও প্রচারে সহযোগিতা",
      "Support with venue and outreach",
      "स्थान और प्रचार में सहयोग",
    ),
    source: "https://www.pbssd.gov.in/",
    updated: "2026-07-30",
  },
  {
    slug: "canal-bank-cleanup",
    category: "environment",
    ward: "Ward 17",
    status: "awaited",
    title: L(
      "খাল পাড় পরিচ্ছন্নতা কর্মসূচি",
      "Canal bank cleanliness programme",
      "नहर तट स्वच्छता कार्यक्रम",
    ),
    summary: L(
      "পরিচ্ছন্নতা কর্মসূচির বর্তমান অবস্থা সম্পর্কে যাচাই করা তথ্যের অপেক্ষা।",
      "Awaiting verified information on the current status of the cleanliness programme.",
      "स्वच्छता कार्यक्रम की वर्तमान स्थिति की सत्यापित जानकारी प्रतीक्षित।",
    ),
    detail: L(
      "যাচাই না হওয়া পর্যন্ত কোনও অগ্রগতি দাবি করা হবে না।",
      "No progress will be claimed until it is verified.",
      "सत्यापन होने तक किसी प्रगति का दावा नहीं किया जाएगा।",
    ),
    authority: L(
      "সেচ ও জলপথ দপ্তর",
      "Irrigation and waterways department",
      "सिंचाई और जलमार्ग विभाग",
    ),
    officeRole: L("তথ্য চাওয়া হয়েছে", "Information has been requested", "जानकारी माँगी गई है"),
    source: "https://www.wbiwd.gov.in/",
    updated: "2026-08-04",
  },
  {
    slug: "assembly-question-drainage",
    category: "assembly",
    ward: "Constituency-wide",
    status: "completed",
    title: L(
      "বিধানসভায় নিকাশি সংক্রান্ত প্রশ্ন",
      "Assembly question on drainage",
      "विधानसभा में जल निकासी पर प्रश्न",
    ),
    summary: L(
      "বর্ষাকালীন জল জমা নিয়ে বিধানসভায় প্রশ্ন উত্থাপিত হয়েছে।",
      "A question on monsoon waterlogging was raised in the Assembly.",
      "मानसून जलभराव पर विधानसभा में प्रश्न उठाया गया।",
    ),
    detail: L(
      "প্রশ্ন ও উত্তরের বিবরণ বিধানসভার সরকারি নথিতে পাওয়া যাবে।",
      "The question and reply are available in the Assembly's official records.",
      "प्रश्न और उत्तर विधानसभा के आधिकारिक अभिलेखों में उपलब्ध हैं।",
    ),
    authority: L(
      "পশ্চিমবঙ্গ বিধানসভা",
      "West Bengal Legislative Assembly",
      "पश्चिम बंगाल विधानसभा",
    ),
    officeRole: L("প্রশ্ন উত্থাপন", "Raised the question", "प्रश्न उठाया"),
    source: "https://www.wbassembly.gov.in/",
    updated: "2026-02-14",
  },
  {
    slug: "widow-pension-awareness",
    category: "welfare",
    ward: "Ward 30",
    status: "in_progress",
    title: L(
      "সামাজিক পেনশন সচেতনতা শিবির",
      "Social pension awareness camp",
      "सामाजिक पेंशन जागरूकता शिविर",
    ),
    summary: L(
      "যোগ্য আবেদনকারীদের সরকারি পোর্টালে আবেদন করতে সহায়তা।",
      "Helping eligible applicants apply through the official government portal.",
      "पात्र आवेदकों को आधिकारिक सरकारी पोर्टल पर आवेदन में सहायता।",
    ),
    detail: L(
      "আবেদনের সিদ্ধান্ত সম্পূর্ণভাবে সরকারি দপ্তরের এক্তিয়ারভুক্ত।",
      "Decisions on applications rest entirely with the government department.",
      "आवेदनों पर निर्णय पूरी तरह सरकारी विभाग के अधिकार क्षेत्र में है।",
    ),
    authority: L(
      "নারী, শিশু ও সমাজকল্যাণ দপ্তর",
      "Women, child and social welfare department",
      "महिला, बाल एवं समाज कल्याण विभाग",
    ),
    officeRole: L(
      "সচেতনতা ও আবেদনে সহায়তা",
      "Awareness and application assistance",
      "जागरूकता और आवेदन सहायता",
    ),
    source: "https://jaibangla.wb.gov.in/",
    updated: "2026-06-01",
  },
];

export const localities = [
  "Maheshtala",
  "Budge Budge Trunk Road",
  "Santoshpur",
  "Chatta Kalikapur",
  "Rabindranagar",
  "Akra Phatak",
  "Batanagar",
  "Nungi",
  "Mahestala Bazar",
  "Paschim Putiary Road",
  "Daspara",
  "Sarkarpool",
  "Jinjira Bazar",
  "Baruipara",
  "Chandanagar",
];

export const wards = Array.from({ length: 35 }, (_, i) => `Ward ${i + 1}`);

export type ResourceCategory =
  | "emergency"
  | "municipality"
  | "police"
  | "fire"
  | "health"
  | "electricity"
  | "water"
  | "transport"
  | "schemes"
  | "documents"
  | "grievance";

export const resourceCategories: { id: ResourceCategory; label: LocalizedText }[] = [
  { id: "emergency", label: L("জরুরি পরিষেবা", "Emergency services", "आपातकालीन सेवाएँ") },
  { id: "municipality", label: L("পৌরসভা", "Municipality", "नगरपालिका") },
  { id: "police", label: L("পুলিশ", "Police", "पुलिस") },
  { id: "fire", label: L("দমকল", "Fire", "अग्निशमन") },
  { id: "health", label: L("স্বাস্থ্য", "Hospitals & health", "अस्पताल और स्वास्थ्य") },
  { id: "electricity", label: L("বিদ্যুৎ", "Electricity", "बिजली") },
  { id: "water", label: L("জল ও নিকাশি", "Water & sanitation", "जल और स्वच्छता") },
  { id: "transport", label: L("পরিবহণ", "Transport", "परिवहन") },
  { id: "schemes", label: L("সরকারি প্রকল্প", "Government schemes", "सरकारी योजनाएँ") },
  {
    id: "documents",
    label: L("শংসাপত্র ও নথি", "Certificates & documents", "प्रमाणपत्र और दस्तावेज़"),
  },
  {
    id: "grievance",
    label: L("সরকারি অভিযোগ ব্যবস্থা", "Official grievance systems", "आधिकारिक शिकायत प्रणाली"),
  },
];

export type Resource = {
  id: string;
  category: ResourceCategory;
  name: LocalizedText;
  authority: LocalizedText;
  phone?: string;
  href: string;
  note?: LocalizedText;
  verified: string;
  unverified?: boolean;
};

export const resources: Resource[] = [
  {
    id: "emergency-112",
    category: "emergency",
    name: L("সমন্বিত জরুরি নম্বর", "Integrated emergency number", "एकीकृत आपातकालीन नंबर"),
    authority: L("ভারত সরকার", "Government of India", "भारत सरकार"),
    phone: "112",
    href: "https://112.gov.in/",
    verified: "2026-07-01",
  },
  {
    id: "ambulance-102",
    category: "emergency",
    name: L("অ্যাম্বুল্যান্স", "Ambulance", "एम्बुलेंस"),
    authority: L(
      "স্বাস্থ্য ও পরিবার কল্যাণ দপ্তর",
      "Health & family welfare department",
      "स्वास्थ्य एवं परिवार कल्याण विभाग",
    ),
    phone: "102",
    href: "https://www.wbhealth.gov.in/",
    verified: "2026-07-01",
  },
  {
    id: "fire-101",
    category: "fire",
    name: L("দমকল", "Fire services", "अग्निशमन सेवा"),
    authority: L(
      "পশ্চিমবঙ্গ দমকল বিভাগ",
      "West Bengal Fire & Emergency Services",
      "पश्चिम बंगाल अग्निशमन सेवा",
    ),
    phone: "101",
    href: "https://wbfes.wb.gov.in/",
    verified: "2026-07-01",
  },
  {
    id: "police-100",
    category: "police",
    name: L("পুলিশ", "Police", "पुलिस"),
    authority: L(
      "দক্ষিণ ২৪ পরগনা জেলা পুলিশ",
      "South 24 Parganas District Police",
      "दक्षिण 24 परगना ज़िला पुलिस",
    ),
    phone: "100",
    href: "https://south24parganaspolice.gov.in/",
    verified: "2026-07-01",
  },
  {
    id: "women-helpline",
    category: "emergency",
    name: L("মহিলা হেল্পলাইন", "Women's helpline", "महिला हेल्पलाइन"),
    authority: L("ভারত সরকার", "Government of India", "भारत सरकार"),
    phone: "181",
    href: "https://wcd.nic.in/",
    verified: "2026-07-01",
  },
  {
    id: "child-helpline",
    category: "emergency",
    name: L("চাইল্ডলাইন", "Childline", "चाइल्डलाइन"),
    authority: L("ভারত সরকার", "Government of India", "भारत सरकार"),
    phone: "1098",
    href: "https://wcd.nic.in/",
    verified: "2026-07-01",
  },
  {
    id: "maheshtala-municipality",
    category: "municipality",
    name: L("মহেশতলা পৌরসভা", "Maheshtala Municipality", "महेशतला नगरपालिका"),
    authority: L("পৌর ও নগরোন্নয়ন দপ্তর", "Municipal affairs department", "नगर मामलों का विभाग"),
    href: "https://www.wbdma.gov.in/",
    note: L(
      "ওয়ার্ড, সম্পত্তি কর ও পৌর পরিষেবা",
      "Wards, property tax and municipal services",
      "वार्ड, संपत्ति कर और नगर सेवाएँ",
    ),
    verified: "2026-06-20",
  },
  {
    id: "wbsedcl",
    category: "electricity",
    name: L("বিদ্যুৎ পরিষেবা", "Electricity supply", "बिजली आपूर्ति"),
    authority: L("WBSEDCL", "WBSEDCL", "WBSEDCL"),
    phone: "19121",
    href: "https://www.wbsedcl.in/",
    verified: "2026-06-20",
  },
  {
    id: "phed",
    category: "water",
    name: L(
      "জনস্বাস্থ্য কারিগরি দপ্তর",
      "Public health engineering department",
      "लोक स्वास्थ्य अभियांत्रिकी विभाग",
    ),
    authority: L("পশ্চিমবঙ্গ সরকার", "Government of West Bengal", "पश्चिम बंगाल सरकार"),
    href: "https://www.wbphed.gov.in/",
    verified: "2026-06-20",
  },
  {
    id: "transport",
    category: "transport",
    name: L("পরিবহণ দপ্তর", "Transport department", "परिवहन विभाग"),
    authority: L("পশ্চিমবঙ্গ সরকার", "Government of West Bengal", "पश्चिम बंगाल सरकार"),
    href: "https://transport.wb.gov.in/",
    note: L(
      "লাইসেন্স, পারমিট ও বাস তথ্য",
      "Licences, permits and bus information",
      "लाइसेंस, परमिट और बस जानकारी",
    ),
    verified: "2026-06-20",
  },
  {
    id: "jaibangla",
    category: "schemes",
    name: L("সামাজিক পেনশন প্রকল্প", "Social pension schemes", "सामाजिक पेंशन योजनाएँ"),
    authority: L("পশ্চিমবঙ্গ সরকার", "Government of West Bengal", "पश्चिम बंगाल सरकार"),
    href: "https://jaibangla.wb.gov.in/",
    verified: "2026-06-20",
  },
  {
    id: "swasthyasathi",
    category: "health",
    name: L("স্বাস্থ্যসাথী", "Swasthya Sathi", "स्वास्थ्य साथी"),
    authority: L("পশ্চিমবঙ্গ সরকার", "Government of West Bengal", "पश्चिम बंगाल सरकार"),
    href: "https://swasthyasathi.gov.in/",
    note: L(
      "যোগ্যতা ও কার্ড সংক্রান্ত তথ্য",
      "Eligibility and card information",
      "पात्रता और कार्ड संबंधी जानकारी",
    ),
    verified: "2026-06-20",
  },
  {
    id: "birth-death",
    category: "documents",
    name: L("জন্ম ও মৃত্যু নিবন্ধন", "Birth & death registration", "जन्म एवं मृत्यु पंजीकरण"),
    authority: L("ভারত সরকার", "Government of India", "भारत सरकार"),
    href: "https://dc.crsorgi.gov.in/",
    verified: "2026-06-20",
  },
  {
    id: "caste-income",
    category: "documents",
    name: L("আয় ও বাসস্থান শংসাপত্র", "Income & residence certificates", "आय और निवास प्रमाणपत्र"),
    authority: L("পশ্চিমবঙ্গ সরকার", "Government of West Bengal", "पश्चिम बंगाल सरकार"),
    href: "https://edistrict.wb.gov.in/",
    verified: "2026-06-20",
  },
  {
    id: "cpgrams",
    category: "grievance",
    name: L(
      "কেন্দ্রীয় সরকারি অভিযোগ পোর্টাল",
      "Central government grievance portal",
      "केंद्र सरकार शिकायत पोर्टल",
    ),
    authority: L("ভারত সরকার", "Government of India", "भारत सरकार"),
    href: "https://pgportal.gov.in/",
    note: L(
      "আনুষ্ঠানিক অভিযোগ এখানে নথিভুক্ত করুন",
      "File formal grievances here",
      "औपचारिक शिकायत यहाँ दर्ज करें",
    ),
    verified: "2026-06-20",
  },
  {
    id: "wb-grievance",
    category: "grievance",
    name: L(
      "রাজ্য সরকারি অভিযোগ ব্যবস্থা",
      "State government grievance system",
      "राज्य सरकार शिकायत प्रणाली",
    ),
    authority: L("পশ্চিমবঙ্গ সরকার", "Government of West Bengal", "पश्चिम बंगाल सरकार"),
    href: "https://cmo.wb.gov.in/",
    verified: "2026-06-20",
  },
];

export const concernCategories = [
  {
    id: "roads",
    label: L("রাস্তা ও আলো", "Roads & street lighting", "सड़क और स्ट्रीट लाइट"),
    resource: "maheshtala-municipality",
  },
  { id: "water", label: L("পানীয় জল", "Drinking water", "पेयजल"), resource: "phed" },
  {
    id: "drainage",
    label: L("নিকাশি ও জল জমা", "Drainage & waterlogging", "जल निकासी और जलभराव"),
    resource: "maheshtala-municipality",
  },
  {
    id: "waste",
    label: L("বর্জ্য ও পরিচ্ছন্নতা", "Waste & cleanliness", "कचरा और स्वच्छता"),
    resource: "maheshtala-municipality",
  },
  { id: "electricity", label: L("বিদ্যুৎ", "Electricity", "बिजली"), resource: "wbsedcl" },
  {
    id: "health",
    label: L("স্বাস্থ্য পরিষেবা", "Health services", "स्वास्थ्य सेवाएँ"),
    resource: "swasthyasathi",
  },
  { id: "safety", label: L("নিরাপত্তা", "Safety", "सुरक्षा"), resource: "police-100" },
  { id: "transport", label: L("পরিবহণ", "Transport", "परिवहन"), resource: "transport" },
  {
    id: "documents",
    label: L("শংসাপত্র ও নথি", "Certificates & documents", "प्रमाणपत्र और दस्तावेज़"),
    resource: "caste-income",
  },
  { id: "other", label: L("অন্যান্য", "Other", "अन्य"), resource: "wb-grievance" },
] as const;

/** Aggregated, anonymous public-concern trends. Demo values pending live data. */
export const concernTrends = [
  {
    id: "drainage",
    label: L("নিকাশি ও জল জমা", "Drainage & waterlogging", "जल निकासी और जलभराव"),
    share: 26,
    delta: 4,
  },
  { id: "water", label: L("পানীয় জল", "Drinking water", "पेयजल"), share: 19, delta: -2 },
  {
    id: "roads",
    label: L("রাস্তা ও আলো", "Roads & street lighting", "सड़क और स्ट्रीट लाइट"),
    share: 17,
    delta: 1,
  },
  {
    id: "waste",
    label: L("বর্জ্য ও পরিচ্ছন্নতা", "Waste & cleanliness", "कचरा और स्वच्छता"),
    share: 14,
    delta: 3,
  },
  {
    id: "health",
    label: L("স্বাস্থ্য পরিষেবা", "Health services", "स्वास्थ्य सेवाएँ"),
    share: 12,
    delta: -1,
  },
  { id: "transport", label: L("পরিবহণ", "Transport", "परिवहन"), share: 12, delta: 0 },
];

export type CommunityStory = {
  slug: string;
  kind: LocalizedText;
  name: string;
  title: LocalizedText;
  body: LocalizedText;
  consent: string;
};

export const communityStories: CommunityStory[] = [
  {
    slug: "riverside-library",
    kind: L("শিক্ষা", "Education", "शिक्षा"),
    name: "Ananya Ghosh",
    title: L(
      "নদীর ধারে ছোট্ট পাঠাগার",
      "A small library by the river",
      "नदी किनारे एक छोटा पुस्तकालय",
    ),
    body: L(
      "প্রতি রবিবার সকালে পাড়ার শিশুদের নিয়ে খোলা আকাশের নিচে পড়ার আসর। (সম্মতি সহ প্রকাশিত নমুনা কাহিনি)",
      "Every Sunday morning, an open-air reading circle for neighbourhood children. (Demo story published with consent)",
      "हर रविवार सुबह मोहल्ले के बच्चों के लिए खुले आसमान के नीचे पढ़ने की मंडली। (सहमति सहित प्रकाशित नमूना कहानी)",
    ),
    consent: "2026-04-10",
  },
  {
    slug: "kantha-collective",
    kind: L("শিল্প ও কারুশিল্প", "Art & craft", "कला और शिल्प"),
    name: "Rehana Bibi",
    title: L(
      "কাঁথা সেলাইয়ের নতুন প্রজন্ম",
      "A new generation of kantha stitch",
      "कांथा कढ़ाई की नई पीढ़ी",
    ),
    body: L(
      "বারোজন মহিলার একটি দল ঐতিহ্যবাহী কাঁথা সেলাইকে সমসাময়িক নকশায় নিয়ে যাচ্ছেন।",
      "A group of twelve women is carrying traditional kantha stitch into contemporary design.",
      "बारह महिलाओं का एक समूह पारंपरिक कांथा कढ़ाई को समकालीन डिज़ाइन तक ले जा रहा है।",
    ),
    consent: "2026-05-22",
  },
  {
    slug: "football-ground",
    kind: L("খেলাধুলা", "Sports", "खेल"),
    name: "Sk. Imran",
    title: L("মাঠে ফেরা", "Returning to the field", "मैदान पर वापसी"),
    body: L(
      "স্থানীয় ক্লাবের উদ্যোগে কিশোরদের নিয়মিত ফুটবল অনুশীলন শুরু হয়েছে।",
      "A local club has restarted regular football practice for teenagers.",
      "एक स्थानीय क्लब ने किशोरों के लिए नियमित फ़ुटबॉल अभ्यास फिर शुरू किया है।",
    ),
    consent: "2026-06-02",
  },
  {
    slug: "science-fair",
    kind: L("ছাত্রছাত্রী", "Students", "विद्यार्थी"),
    name: "Trisha Mondal",
    title: L(
      "বিজ্ঞান মেলায় জলের মডেল",
      "A water model at the science fair",
      "विज्ञान मेले में जल मॉडल",
    ),
    body: L(
      "একাদশ শ্রেণির ছাত্রী বৃষ্টির জল সংরক্ষণের একটি সহজ মডেল তৈরি করেছে।",
      "A class eleven student built a simple rainwater harvesting model.",
      "ग्यारहवीं कक्षा की छात्रा ने वर्षा जल संचयन का एक सरल मॉडल बनाया।",
    ),
    consent: "2026-06-28",
  },
];

export type EventItem = {
  slug: string;
  date: string;
  time: string;
  title: LocalizedText;
  venue: LocalizedText;
  organiser: LocalizedText;
  type: LocalizedText;
  accessibility: LocalizedText;
  map: string;
};

export const events: EventItem[] = [
  {
    slug: "ward-meeting-september",
    date: "2026-09-12",
    time: "17:00",
    title: L("ওয়ার্ড জনসভা", "Ward public meeting", "वार्ड जनसभा"),
    venue: L("সরকারপুল কমিউনিটি হল", "Sarkarpool Community Hall", "सरकारपूल सामुदायिक हॉल"),
    organiser: L(
      "বিধায়ক জনসংযোগ কার্যালয়",
      "MLA public liaison office",
      "विधायक जनसंपर्क कार्यालय",
    ),
    type: L("জনসভা", "Public meeting", "जनसभा"),
    accessibility: L("হুইলচেয়ার প্রবেশযোগ্য", "Wheelchair accessible", "व्हीलचेयर सुलभ"),
    map: "https://www.openstreetmap.org/search?query=Maheshtala",
  },
  {
    slug: "health-camp-october",
    date: "2026-10-04",
    time: "09:30",
    title: L(
      "বিনামূল্যে স্বাস্থ্য পরীক্ষা শিবির",
      "Free health screening camp",
      "निःशुल्क स्वास्थ्य जाँच शिविर",
    ),
    venue: L(
      "নুঙ্গি প্রাথমিক বিদ্যালয় প্রাঙ্গণ",
      "Nungi Primary School grounds",
      "नुंगी प्राथमिक विद्यालय परिसर",
    ),
    organiser: L(
      "স্থানীয় স্বাস্থ্যকেন্দ্রের সহযোগিতায়",
      "With the local health centre",
      "स्थानीय स्वास्थ्य केंद्र के सहयोग से",
    ),
    type: L("স্বাস্থ্য শিবির", "Health camp", "स्वास्थ्य शिविर"),
    accessibility: L(
      "র‍্যাম্প ও বসার ব্যবস্থা",
      "Ramp and seating available",
      "रैंप और बैठने की व्यवस्था",
    ),
    map: "https://www.openstreetmap.org/search?query=Nungi",
  },
  {
    slug: "youth-workshop-october",
    date: "2026-10-19",
    time: "11:00",
    title: L("যুব দক্ষতা কর্মশালা", "Youth skills workshop", "युवा कौशल कार्यशाला"),
    venue: L("বাটানগর যুব কেন্দ্র", "Batanagar Youth Centre", "बाटानगर युवा केंद्र"),
    organiser: L(
      "বিধায়ক কার্যালয় ও স্থানীয় ক্লাব",
      "MLA office with local clubs",
      "विधायक कार्यालय और स्थानीय क्लब",
    ),
    type: L("কর্মশালা", "Workshop", "कार्यशाला"),
    accessibility: L(
      "সাংকেতিক ভাষায় সহায়তা অনুরোধসাপেক্ষ",
      "Sign-language support on request",
      "अनुरोध पर सांकेतिक भाषा सहायता",
    ),
    map: "https://www.openstreetmap.org/search?query=Batanagar",
  },
  {
    slug: "monsoon-review-august",
    date: "2026-07-26",
    time: "16:00",
    title: L(
      "বর্ষা প্রস্তুতি পর্যালোচনা সভা",
      "Monsoon preparedness review",
      "मानसून तैयारी समीक्षा",
    ),
    venue: L("মহেশতলা বাজার সভাগৃহ", "Maheshtala Bazar meeting hall", "महेशतला बाज़ार सभागार"),
    organiser: L(
      "বিধায়ক জনসংযোগ কার্যালয়",
      "MLA public liaison office",
      "विधायक जनसंपर्क कार्यालय",
    ),
    type: L("পর্যালোচনা সভা", "Review meeting", "समीक्षा बैठक"),
    accessibility: L("স্থল তলে আয়োজিত", "Held on the ground floor", "भूतल पर आयोजित"),
    map: "https://www.openstreetmap.org/search?query=Maheshtala+Bazar",
  },
];

export type MediaItem = {
  id: string;
  kind: LocalizedText;
  title: LocalizedText;
  outlet: LocalizedText;
  date: string;
  href: string;
  orientation: "portrait" | "landscape";
};

export const mediaItems: MediaItem[] = [
  {
    id: "m1",
    kind: L("বিধানসভা", "Assembly clip", "विधानसभा क्लिप"),
    title: L(
      "নিকাশি নিয়ে বিধানসভায় বক্তব্য",
      "Assembly remarks on drainage",
      "जल निकासी पर विधानसभा में वक्तव्य",
    ),
    outlet: L("পশ্চিমবঙ্গ বিধানসভা", "WB Legislative Assembly", "प. बंगाल विधानसभा"),
    date: "2026-02-14",
    href: "https://www.wbassembly.gov.in/",
    orientation: "landscape",
  },
  {
    id: "m2",
    kind: L("সাক্ষাৎকার", "Interview", "साक्षात्कार"),
    title: L(
      "স্থানীয় সংবাদমাধ্যমে সাক্ষাৎকার",
      "Interview with a local outlet",
      "स्थानीय समाचार माध्यम से साक्षात्कार",
    ),
    outlet: L("স্থানীয় সংবাদ", "Local news", "स्थानीय समाचार"),
    date: "2026-03-08",
    href: "https://www.wbassembly.gov.in/",
    orientation: "portrait",
  },
  {
    id: "m3",
    kind: L("সংবাদ", "Press coverage", "प्रेस कवरेज"),
    title: L(
      "স্বাস্থ্য শিবির নিয়ে প্রতিবেদন",
      "Report on the health camps",
      "स्वास्थ्य शिविरों पर रिपोर्ट",
    ),
    outlet: L("স্থানীয় সংবাদ", "Local news", "स्थानीय समाचार"),
    date: "2026-03-25",
    href: "https://www.wbhealth.gov.in/",
    orientation: "landscape",
  },
  {
    id: "m4",
    kind: L("বক্তৃতা", "Speech", "भाषण"),
    title: L(
      "পাড়া বৈঠকে বক্তব্য",
      "Remarks at a neighbourhood meeting",
      "मोहल्ला बैठक में वक्तव्य",
    ),
    outlet: L("কার্যালয় সংরক্ষণ", "Office archive", "कार्यालय अभिलेख"),
    date: "2026-05-11",
    href: "https://www.wbassembly.gov.in/",
    orientation: "portrait",
  },
  {
    id: "m5",
    kind: L("ভিডিও", "Video", "वीडियो"),
    title: L("মহেশতলার সকাল", "A morning in Maheshtala", "महेशतला की सुबह"),
    outlet: L("কার্যালয় সংরক্ষণ", "Office archive", "कार्यालय अभिलेख"),
    date: "2026-06-02",
    href: "https://www.openstreetmap.org/search?query=Maheshtala",
    orientation: "landscape",
  },
  {
    id: "m6",
    kind: L("রিল", "Reel", "रील"),
    title: L("যুব কর্মশালার ঝলক", "Glimpses of the youth workshop", "युवा कार्यशाला की झलक"),
    outlet: L("কার্যালয় সংরক্ষণ", "Office archive", "कार्यालय अभिलेख"),
    date: "2026-07-30",
    href: "https://www.pbssd.gov.in/",
    orientation: "portrait",
  },
];

export const faqs = [
  {
    q: L(
      "এই ওয়েবসাইটটি কি সরকারি?",
      "Is this an official government website?",
      "क्या यह सरकारी वेबसाइट है?",
    ),
    a: L(
      "না। এটি একটি বেসরকারিভাবে পরিচালিত জনতথ্য প্ল্যাটফর্ম। সরকারি পরিষেবার জন্য এখানে দেওয়া সরকারি লিঙ্ক ব্যবহার করুন।",
      "No. This is a privately managed public-information platform. For government services, use the official links provided here.",
      "नहीं। यह एक निजी रूप से संचालित जन-सूचना मंच है। सरकारी सेवाओं के लिए यहाँ दिए गए आधिकारिक लिंक का उपयोग करें।",
    ),
  },
  {
    q: L(
      "আমি কি এখানে অভিযোগ জানাতে পারি?",
      "Can I file a complaint here?",
      "क्या मैं यहाँ शिकायत दर्ज कर सकता हूँ?",
    ),
    a: L(
      "না। 'আপনার কথা' ফর্মটি কেবল সামগ্রিক জনমত বোঝার জন্য। আনুষ্ঠানিক অভিযোগের জন্য সরকারি পোর্টালের লিঙ্ক দেওয়া আছে।",
      "No. The 'Share a Concern' form only helps understand broad public sentiment. Links to official grievance portals are provided.",
      "नहीं। 'अपनी बात कहें' फ़ॉर्म केवल व्यापक जनभावना समझने के लिए है। आधिकारिक शिकायत पोर्टल के लिंक दिए गए हैं।",
    ),
  },
  {
    q: L(
      "আমার তথ্য কি প্রকাশ্যে আসে?",
      "Is my information published publicly?",
      "क्या मेरी जानकारी सार्वजनिक होती है?",
    ),
    a: L(
      "না। জমা দেওয়া বার্তা কেবল বিভাগ ও ওয়ার্ড অনুযায়ী সংখ্যায় দেখানো হয়। নাম বা ফোন নম্বর কখনও প্রকাশ করা হয় না।",
      "No. Submissions are shown only as counts by category and ward. Names and phone numbers are never published.",
      "नहीं। सबमिशन केवल श्रेणी और वार्ड के अनुसार गिनती में दिखाए जाते हैं। नाम या फ़ोन नंबर कभी प्रकाशित नहीं होते।",
    ),
  },
  {
    q: L(
      "তথ্য ভুল থাকলে কী করব?",
      "What if information is incorrect?",
      "जानकारी ग़लत हो तो क्या करें?",
    ),
    a: L(
      "সংশোধনের অনুরোধ পাতায় জানান। যাচাইয়ের পরে সংশোধন করা হবে এবং হালনাগাদের তারিখ বদলে যাবে।",
      "Use the correction request page. After verification the entry is corrected and the last-updated date changes.",
      "सुधार अनुरोध पृष्ठ का उपयोग करें। सत्यापन के बाद प्रविष्टि सुधारी जाएगी और अद्यतन तिथि बदल जाएगी।",
    ),
  },
];

export const poll = {
  question: L(
    "কোন জনতথ্য আরও সহজে পাওয়া উচিত?",
    "Which public information should be easier to find?",
    "कौन सी जन सूचना और आसानी से मिलनी चाहिए?",
  ),
  options: [
    {
      id: "schemes",
      label: L("সরকারি প্রকল্প", "Government schemes", "सरकारी योजनाएँ"),
      votes: 142,
    },
    {
      id: "documents",
      label: L("শংসাপত্র ও নথি", "Certificates & documents", "प्रमाणपत्र और दस्तावेज़"),
      votes: 118,
    },
    {
      id: "health",
      label: L("স্বাস্থ্য পরিষেবা", "Health services", "स्वास्थ्य सेवाएँ"),
      votes: 96,
    },
    { id: "transport", label: L("পরিবহণ", "Transport", "परिवहन"), votes: 61 },
  ],
};

export const priorities = [
  {
    title: L("নিকাশি ও জল", "Drainage and water", "जल निकासी और जल"),
    body: L(
      "বর্ষায় জল জমা কমানো ও পানীয় জলের নাগাল বাড়ানো।",
      "Reducing monsoon waterlogging and widening access to drinking water.",
      "मानसून जलभराव कम करना और पेयजल पहुँच बढ़ाना।",
    ),
  },
  {
    title: L("শিক্ষা ও যুব", "Education and youth", "शिक्षा और युवा"),
    body: L(
      "বিদ্যালয়ের পরিকাঠামো ও দক্ষতা প্রশিক্ষণে সহায়তা।",
      "Support for school infrastructure and skills training.",
      "विद्यालय अवसंरचना और कौशल प्रशिक्षण में सहयोग।",
    ),
  },
  {
    title: L("স্বাস্থ্য", "Health", "स्वास्थ्य"),
    body: L(
      "প্রাথমিক স্বাস্থ্য পরিষেবা ও শিবিরের নিয়মিত আয়োজন।",
      "Primary health services and regular camps.",
      "प्राथमिक स्वास्थ्य सेवाएँ और नियमित शिविर।",
    ),
  },
  {
    title: L("স্বচ্ছ তথ্য", "Transparent information", "पारदर्शी जानकारी"),
    body: L(
      "প্রতিটি দাবির সঙ্গে সূত্র ও হালনাগাদের তারিখ।",
      "A source and last-updated date beside every claim.",
      "हर दावे के साथ स्रोत और अद्यतन तिथि।",
    ),
  },
];
