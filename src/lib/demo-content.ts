import { useEffect, useState } from "react";

export type DemoContent = {
  heroBn: string;
  heroEn: string;
  heroHi: string;
  updateTitleBn: string;
  updateTitleEn: string;
  updateTitleHi: string;
  updateSummaryBn: string;
  updateSummaryEn: string;
  updateSummaryHi: string;
  updateWard: string;
  updatedAt: string;
};

export const defaultDemoContent: DemoContent = {
  heroBn: "মহেশতলার কথা, মহেশতলার ভবিষ্যৎ।",
  heroEn: "Maheshtala's voice. Maheshtala's future.",
  heroHi: "महेशतला की आवाज़, महेशतला का भविष्य।",
  updateTitleBn: "আজকের মাঠপর্যায়ের আপডেট",
  updateTitleEn: "Today's field update",
  updateTitleHi: "आज का क्षेत्रीय अपडेट",
  updateSummaryBn:
    "মানুষের কথা শুনে সংশ্লিষ্ট দপ্তরের কাছে পৌঁছে দেওয়া এবং যাচাই করা অগ্রগতি প্রকাশ করা—এই ডিজিটাল সেতুর মূল কাজ।",
  updateSummaryEn:
    "Listening to residents, routing matters to the appropriate authority and publishing verified progress—this is what the digital bridge is designed to support.",
  updateSummaryHi:
    "लोगों की बात सुनना, उचित विभाग तक पहुँचाना और सत्यापित प्रगति प्रकाशित करना—यही इस डिजिटल सेतु का उद्देश्य है।",
  updateWard: "Maheshtala",
  updatedAt: "2026-08-13",
};

const STORAGE_KEY = "maheshtala-connect-demo-content-v1";
const UPDATE_EVENT = "maheshtala-demo-content-updated";

export function getDemoContent(): DemoContent {
  if (typeof window === "undefined") return defaultDemoContent;

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return defaultDemoContent;
    return { ...defaultDemoContent, ...(JSON.parse(stored) as Partial<DemoContent>) };
  } catch {
    return defaultDemoContent;
  }
}

export function saveDemoContent(content: DemoContent) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
  window.dispatchEvent(new CustomEvent(UPDATE_EVENT));
}

export function resetDemoContent() {
  window.localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new CustomEvent(UPDATE_EVENT));
}

export function useDemoContent() {
  const [content, setContent] = useState(defaultDemoContent);

  useEffect(() => {
    const sync = () => setContent(getDemoContent());
    sync();
    window.addEventListener("storage", sync);
    window.addEventListener(UPDATE_EVENT, sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener(UPDATE_EVENT, sync);
    };
  }, []);

  return content;
}
