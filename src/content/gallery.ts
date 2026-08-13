import type { LocalizedText } from "@/lib/i18n";
import street from "@/assets/place-street.jpg";
import ghat from "@/assets/place-ghat.jpg";
import mansion from "@/assets/place-mansion.jpg";
import letterpress from "@/assets/place-letterpress.jpg";

const L = (bn: string, en: string, hi: string): LocalizedText => ({ bn, en, hi });

export type GalleryCategory = "locality" | "river" | "heritage" | "culture" | "field";

export const galleryCategories: { id: GalleryCategory; label: LocalizedText }[] = [
  { id: "locality", label: L("পাড়া ও রাস্তা", "Streets & paras", "मोहल्ले और सड़कें") },
  { id: "river", label: L("নদীপাড়", "Riverfront", "नदी किनारा") },
  { id: "heritage", label: L("ঐতিহ্য", "Heritage", "विरासत") },
  { id: "culture", label: L("সংস্কৃতি", "Culture", "संस्कृति") },
  { id: "field", label: L("মাঠপর্যায়ের নথি", "Field record", "क्षेत्रीय अभिलेख") },
];

export type GalleryPhoto = {
  id: string;
  src?: string;
  width?: number;
  height?: number;
  orientation: "landscape" | "portrait";
  category: GalleryCategory;
  title: LocalizedText;
  caption: LocalizedText;
  place: LocalizedText;
  date: string;
  credit: LocalizedText;
  /** true = an editable, clearly-labelled slot awaiting an authorised photograph */
  placeholder?: boolean;
};

export const galleryPhotos: GalleryPhoto[] = [
  {
    id: "g-street",
    src: street,
    width: 1600,
    height: 1072,
    orientation: "landscape",
    category: "locality",
    title: L("ভোরের মহেশতলা", "Maheshtala at first light", "भोर की महेशतला"),
    caption: L(
      "দিন শুরুর আগে বাজারের রাস্তা — যেখানে প্রতিদিনের জনসংযোগ শুরু হয়।",
      "The bazaar road before the day begins — where everyday public contact starts.",
      "दिन शुरू होने से पहले बाज़ार की सड़क — जहाँ रोज़ का जनसंपर्क शुरू होता है।",
    ),
    place: L("মহেশতলা বাজার", "Maheshtala Bazar", "महेशतला बाज़ार"),
    date: "2026-05-18",
    credit: L("কার্যালয় সংরক্ষণ", "Office archive", "कार्यालय अभिलेख"),
  },
  {
    id: "g-ghat",
    src: ghat,
    width: 1600,
    height: 1072,
    orientation: "landscape",
    category: "river",
    title: L("হুগলির ঘাট", "The Hooghly ghat", "हुगली का घाट"),
    caption: L(
      "নদীপাড়ের জীবিকা ও নিকাশি — দুটিই পাড়ার আলোচনার নিয়মিত বিষয়।",
      "Riverside livelihoods and drainage — both recur in every neighbourhood meeting.",
      "नदी किनारे की आजीविका और जल निकासी — दोनों हर मोहल्ला बैठक में आते हैं।",
    ),
    place: L("নুঙ্গি নদীপাড়", "Nungi riverfront", "नुंगी नदी किनारा"),
    date: "2026-04-06",
    credit: L("কার্যালয় সংরক্ষণ", "Office archive", "कार्यालय अभिलेख"),
  },
  {
    id: "g-mansion",
    src: mansion,
    width: 1200,
    height: 1504,
    orientation: "portrait",
    category: "heritage",
    title: L("পুরনো বাড়ির খড়খড়ি", "Shutters of an old house", "पुराने घर की खिड़कियाँ"),
    caption: L(
      "বাংলার রেনেসাঁসের স্থাপত্য-স্মৃতি, যা এই প্ল্যাটফর্মের দৃশ্যভাষার ভিত্তি।",
      "The architectural memory of the Bengal Renaissance that grounds this platform's visual language.",
      "बंगाल पुनर्जागरण की स्थापत्य स्मृति, जो इस मंच की दृश्य भाषा का आधार है।",
    ),
    place: L("দক্ষিণ ২৪ পরগনা", "South 24 Parganas", "दक्षिण 24 परगना"),
    date: "2026-03-02",
    credit: L("কার্যালয় সংরক্ষণ", "Office archive", "कार्यालय अभिलेख"),
  },
  {
    id: "g-letterpress",
    src: letterpress,
    width: 1600,
    height: 1072,
    orientation: "landscape",
    category: "culture",
    title: L("সীসার হরফে বাংলা", "Bengali in lead type", "सीसे के अक्षरों में बांग्ला"),
    caption: L(
      "ছাপাখানার ঐতিহ্য — তথ্য প্রকাশের দায়িত্ববোধ এখানেই শেখা।",
      "The letterpress tradition — where the discipline of publishing information was learned.",
      "प्रेस की परंपरा — जहाँ जानकारी प्रकाशित करने का अनुशासन सीखा गया।",
    ),
    place: L("কলকাতা", "Kolkata", "कोलकाता"),
    date: "2026-02-11",
    credit: L("কার্যালয় সংরক্ষণ", "Office archive", "कार्यालय अभिलेख"),
  },
  {
    id: "g-slot-1",
    orientation: "landscape",
    category: "field",
    placeholder: true,
    title: L("পাড়া বৈঠকের ছবি", "Neighbourhood meeting photograph", "मोहल्ला बैठक की तस्वीर"),
    caption: L(
      "অনুমোদিত আসল ছবি আপলোডের জন্য সংরক্ষিত স্থান। কোনও কৃত্রিম বা স্টক ছবি ব্যবহার করা হয়নি।",
      "Reserved slot for an authorised, authentic photograph. No artificial or stock imagery is used.",
      "अनुमोदित वास्तविक तस्वीर अपलोड के लिए आरक्षित स्थान। कोई कृत्रिम या स्टॉक छवि नहीं।",
    ),
    place: L("সরকারপুল", "Sarkarpool", "सरकारपूल"),
    date: "2026-07-26",
    credit: L("আপলোড অপেক্ষমাণ", "Upload pending", "अपलोड प्रतीक्षित"),
  },
  {
    id: "g-slot-2",
    orientation: "portrait",
    category: "field",
    placeholder: true,
    title: L("স্বাস্থ্য শিবিরের ছবি", "Health camp photograph", "स्वास्थ्य शिविर की तस्वीर"),
    caption: L(
      "সম্মতিসহ আসল ছবি এলে এই স্থানে বসবে।",
      "An authentic, consented photograph will sit in this slot once provided.",
      "सहमति सहित वास्तविक तस्वीर मिलने पर इस स्थान पर लगेगी।",
    ),
    place: L("নুঙ্গি", "Nungi", "नुंगी"),
    date: "2026-06-14",
    credit: L("আপলোড অপেক্ষমাণ", "Upload pending", "अपलोड प्रतीक्षित"),
  },
];
