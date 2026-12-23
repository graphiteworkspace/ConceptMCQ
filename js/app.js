// ==============================================================================
// CONCEPTMCQ APPLICATION ENGINE
// 10 Minute School Inspired Architecture • Lucide Icons • KaTeX Math Support
// ==============================================================================

// Lucide icons (ISC license, lucide.dev) used by script-rendered markup
const ICON_PATHS = {
  'camera': '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z" /><circle cx="12" cy="13" r="3" />',
  'chart-column': '<path d="M3 3v16a2 2 0 0 0 2 2h16" /><path d="M18 17V9" /><path d="M13 17V5" /><path d="M8 17v-3" />',
  'zap': '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />',
  'lock': '<rect width="18" height="11" x="3" y="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />',
  'crown': '<path d="M3 7l4 4 5-7 5 7 4-4-2 11H5z" /><path d="M5 21h14" />',
  'circle-help': '<circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><path d="M12 17h.01" />',
  'timer': '<line x1="10" x2="14" y1="2" y2="2" /><line x1="12" x2="15" y1="14" y2="11" /><circle cx="12" cy="14" r="8" />',
  'rotate-ccw': '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" />',
  'globe': '<circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" />',
  'newspaper': '<path d="M15 18h-5" /><path d="M18 14h-8" /><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2" /><rect width="8" height="4" x="10" y="6" rx="1" />',
  'landmark': '<path d="M10 18v-7" /><path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z" /><path d="M14 18v-7" /><path d="M18 18v-7" /><path d="M3 22h18" /><path d="M6 18v-7" />',
  'megaphone': '<path d="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" /><path d="M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14" /><path d="M8 6v8" />',
  'brain': '<path d="M12 18V5" /><path d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4" /><path d="M17.707 6.294A3 3 0 1 0 12 5a3 3 0 1 0-5.707 1.294" /><path d="M17.996 5.125a4 4 0 0 1 2.526 5.77" /><path d="M18 18a4 4 0 0 0 2-7.465" /><path d="M19.967 17.482a4 4 0 1 1-7.967.517 4 4 0 1 1-7.967-.517" /><path d="M6 18a4 4 0 0 1-2-7.465" /><path d="M6.004 5.125a4 4 0 0 0-2.526 5.77" />',
  'atom': '<circle cx="12" cy="12" r="1" /><path d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5" /><path d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5" />',
  'flask-conical': '<path d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2" /><path d="M6.453 15h11.094" /><path d="M8.5 2h7" />',
  'sigma': '<path d="M18 7V5a1 1 0 0 0-1-1H6.5a.5.5 0 0 0-.4.8l4.5 6a2 2 0 0 1 0 2.4l-4.5 6a.5.5 0 0 0 .4.8H17a1 1 0 0 0 1-1v-2" />',
  'dna': '<path d="m10 16 1.5 1.5" /><path d="m14 8-1.5-1.5" /><path d="M15 2c-1.798 1.998-2.518 3.995-2.807 5.993" /><path d="m16.5 10.5 1 1" /><path d="m17 6-2.891-2.891" /><path d="M2 15c6.667-6 13.333 0 20-6" /><path d="m20 9 .891.891" /><path d="M3.109 14.109 4 15" /><path d="m6.5 12.5 1 1" /><path d="m7 18 2.891 2.891" /><path d="M9 22c1.798-1.998 2.518-3.995 2.807-5.993" />',
  'book-text': '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" /><path d="M8 11h8" /><path d="M8 7h6" />',
  'languages': '<path d="m5 8 6 6" /><path d="m4 14 6-6 2-3" /><path d="M2 5h12" /><path d="M7 2h1" /><path d="m22 22-5-10-5 10" /><path d="M14 18h6" />',
  'map': '<path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" /><path d="M15 5.764v15" /><path d="M9 3.236v15" />',
  'book-a': '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" /><path d="m8 13 4-7 4 7" /><path d="M9.1 11h5.7" />',
  'calculator': '<rect width="16" height="20" x="4" y="2" rx="2" /><line x1="8" x2="16" y1="6" y2="6" /><line x1="16" x2="16" y1="14" y2="18" /><path d="M16 10h.01" /><path d="M12 10h.01" /><path d="M8 10h.01" /><path d="M12 14h.01" /><path d="M8 14h.01" /><path d="M12 18h.01" /><path d="M8 18h.01" />',
  'briefcase': '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /><rect width="20" height="14" x="2" y="6" rx="2" />',
  'book-open': '<path d="M12 5v16" /><path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z" />',
  'stethoscope': '<path d="M11 2v2" /><path d="M5 2v2" /><path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" /><path d="M8 15a6 6 0 0 0 12 0v-3" /><circle cx="20" cy="10" r="2" />',
  'check': '<path d="M20 6 9 17l-5-5" />',
  'x': '<path d="M18 6 6 18" /><path d="m6 6 12 12" />',
  'info': '<circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" />',
  'circle-check': '<circle cx="12" cy="12" r="10" /><path d="m16 9-5.5 5.5L8 12" />',
  'triangle-alert': '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" /><path d="M12 9v4" /><path d="M12 17h.01" />',
  'bookmark': '<path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />',
  'flag': '<path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528" />',
  'arrow-right': '<path d="M5 12h14" /><path d="m12 5 7 7-7 7" />',
  'party-popper': '<path d="M10 2.015a3 3 0 0 1 .836 3.216" /><path d="M14.53 8.849c0-.798.37-1.596 1.755-1.596 1.126 0 1.855-.515 1.855-1.684C18.153 2.948 20.6 2 22 2" /><path d="M15 2h.01" /><path d="M21 16h.01" /><path d="M22 11.764a3 3 0 0 0-4.246.247" /><path d="M22 7h.01" /><path d="M3.828 15.828 8.13 20.13" /><path d="m5.46 11.462 7.001 7" /><path d="M6 3h.01" /><path d="M6.591 8.465a1 1 0 0 1 1.585-.249l7.595 7.454a1 1 0 0 1-.341 1.646l-12.134 4.68A1 1 0 0 1 2 20.713L6.54 8.579z" />',
  'copy': '<rect width="14" height="14" x="8" y="8" rx="2" ry="2" /><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />',
  'smartphone': '<rect width="14" height="20" x="5" y="2" rx="2" ry="2" /><path d="M12 18h.01" />',
  'log-in': '<path d="m10 17 5-5-5-5" /><path d="M15 12H3" /><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />',
  'log-out': '<path d="m16 17 5-5-5-5" /><path d="M21 12H9" /><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />',
  'shield-check': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /><path d="m9 12 2 2 4-4" />',
  'clock': '<circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />',
  'share': '<path d="M12 2v13" /><path d="m16 6-4-4-4 4" /><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />',
  'building-2': '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" /><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" /><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" /><path d="M10 6h4" /><path d="M10 10h4" /><path d="M10 14h4" /><path d="M10 18h4" />',
  'clipboard-check': '<rect width="8" height="4" x="8" y="2" rx="1" ry="1" /><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /><path d="m9 14 2 2 4-4" />',
  'arrow-left': '<path d="m12 19-7-7 7-7" /><path d="M19 12H5" />',
  'search': '<circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />',
  'user': '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />',
  'chevron-right': '<path d="m9 18 6-6-6-6" />',
  'type': '<path d="M12 4v16" /><path d="M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2" /><path d="M9 20h6" />',
  'graduation-cap': '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" /><path d="M22 10v6" /><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />',
  'download': '<path d="M12 15V3" /><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m7 10 5 5 5-5" />',
  'trash-2': '<path d="M10 11v6" /><path d="M14 11v6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /><path d="M3 6h18" /><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />'
};

function icon(name, size = 20) {
  return `<svg class="ico" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[name] || ""}</svg>`;
}

const SUBJECT_ICONS = {
  psychology: "brain", statistics: "sigma", geography: "map", economics: "landmark", ict: "atom",
  physics: "atom", chemistry: "flask-conical", higher_math: "sigma", biology: "dna",
  bangla_1: "book-text", english_1: "languages", bd_world: "map", vocabulary: "book-a",
  accounting: "calculator", intl_affairs: "globe", current_affairs: "newspaper", finance: "landmark", marketing: "megaphone", general_knowledge: "brain", business_org: "briefcase", english_2: "languages"
};

// Target Configurations (University units + Medical admission)
const TARGET_CONFIGS = {
  admission: {
    id: "admission",
    label: "বিশ্ববিদ্যালয় ভর্তি",
    codeBadge: "UNI",
    desc: "ঢাকা বিশ্ববিদ্যালয়, গুচ্ছ (GST) ও বিশ্ববিদ্যালয় ভর্তি",
    bannerTitle: "ঢাকা বিশ্ববিদ্যালয় ও গুচ্ছ (GST) স্পেশাল মডেল টেস্ট",
    streams: [
      { id: "a_unit", label: "ক-ইউনিট (বিজ্ঞান)", title: "ক-ইউনিট", desc: "বিজ্ঞান", short: "ক", icon: "atom", banner: "ক-ইউনিট (বিজ্ঞান)" },
      { id: "b_unit", label: "খ-ইউনিট (মানবিক)", title: "খ-ইউনিট", desc: "মানবিক", short: "খ", icon: "book-open", banner: "খ-ইউনিট (মানবিক)" },
      { id: "c_unit", label: "গ-ইউনিট (বাণিজ্য)", title: "গ-ইউনিট", desc: "বাণিজ্য", short: "গ", icon: "briefcase", banner: "গ-ইউনিট (বাণিজ্য)" },
      { id: "med_core", label: "মেডিকেল", title: "মেডিকেল", desc: "মেডিকেল ও ডেন্টাল ভর্তি", short: "মেড", icon: "stethoscope", banner: "মেডিকেল" },
      { id: "bp_unit", label: "বিভাগ পরিবর্তন", title: "বিভাগ পরিবর্তন", desc: "ইউনিট পরিবর্তন ভর্তি", short: "বিপ", icon: "book-open", banner: "বিভাগ পরিবর্তন" }
    ],
    subjects: {
      a_unit: [
        { id: "physics", name: "পদার্থ", pastel: "pastel-blue" },
        { id: "chemistry", name: "রসায়ন", pastel: "pastel-blue" },
        { id: "higher_math", name: "গণিত", pastel: "pastel-blue" },
        { id: "biology", name: "জীববিজ্ঞান", pastel: "pastel-blue" },
        { id: "bangla_1", name: "বাংলা", pastel: "pastel-blue" },
        { id: "english_1", name: "ইংরেজি", pastel: "pastel-blue" }
      ],
      b_unit: [
        { id: "bangla_1", name: "বাংলা", pastel: "pastel-blue" },
        { id: "english_1", name: "ইংরেজি", pastel: "pastel-blue" },
        { id: "bd_world", name: "বাংলাদেশ", pastel: "pastel-blue" },
        { id: "intl_affairs", name: "আন্তর্জাতিক", pastel: "pastel-blue" },
        { id: "current_affairs", name: "সাম্প্রতিক", pastel: "pastel-blue" },
        { id: "ict", name: "আইসিটি", pastel: "pastel-blue" },
        { id: "psychology", name: "মনোবিজ্ঞান", pastel: "pastel-blue" },
        { id: "economics", name: "অর্থনীতি", pastel: "pastel-blue" },
        { id: "geography", name: "ভূগোল", pastel: "pastel-blue" },
        { id: "statistics", name: "পরিসংখ্যান", pastel: "pastel-blue" },
        { id: "vocabulary", name: "Vocabulary", pastel: "pastel-blue" }
      ],
      c_unit: [
        { id: "accounting", name: "হিসাববিজ্ঞান", pastel: "pastel-blue" },
        { id: "business_org", name: "ব্যবসায় সংগঠন", pastel: "pastel-blue" },
        { id: "finance", name: "ফিন্যান্স", pastel: "pastel-blue" },
        { id: "marketing", name: "মার্কেটিং", pastel: "pastel-blue" },
        { id: "bangla_1", name: "বাংলা", pastel: "pastel-blue" },
        { id: "english_2", name: "ইংরেজি", pastel: "pastel-blue" }
      ],
      bp_unit: [
        { id: "bangla_1", name: "বাংলা", pastel: "pastel-blue" },
        { id: "english_1", name: "ইংরেজি", pastel: "pastel-blue" },
        { id: "higher_math", name: "গণিত", pastel: "pastel-blue" },
        { id: "ict", name: "আইসিটি", pastel: "pastel-blue" },
        { id: "economics", name: "অর্থনীতি", pastel: "pastel-blue" },
        { id: "geography", name: "ভূগোল", pastel: "pastel-blue" },
        { id: "psychology", name: "মনোবিজ্ঞান", pastel: "pastel-blue" },
        { id: "statistics", name: "পরিসংখ্যান", pastel: "pastel-blue" }
      ],
      med_core: [
        { id: "biology", name: "জীববিজ্ঞান", pastel: "pastel-blue" },
        { id: "chemistry", name: "রসায়ন", pastel: "pastel-blue" },
        { id: "physics", name: "পদার্থ", pastel: "pastel-blue" },
        { id: "english_1", name: "ইংরেজি", pastel: "pastel-blue" },
        { id: "general_knowledge", name: "সাধারণ জ্ঞান", pastel: "pastel-blue" }
      ]
    }
  }
};

// ==============================================================================
// VOCABULARY CONTENT MODEL (ADMISSION -> UNIT "KHA" -> VOCABULARY)
// ==============================================================================
let VOCAB_ITEMS = [
  {
    id: "kha_eng_u1_001",
    subject: "English Language",
    section: "vocabulary",
    admission_unit: "kha",
    lesson_unit: "Unit 1",
    sort_order: 1,
    word: "Amicable",
    part_of_speech: "adjective",
    meaning_bn: "সৌহার্দ্যপূর্ণ, বন্ধুত্বপূর্ণ ও শান্তিপূর্ণ",
    meaning_en: "Characterized by friendliness and goodwill without disagreement",
    synonyms: ["Friendly", "Cordial", "Harmonious", "Amiable"],
    antonyms: ["Hostile", "Antagonistic", "Belligerent", "Unfriendly"],
    example: "Despite their differences, the committee members reached an amicable agreement.",
    source: "Dhaka University 'Kha' Unit Question Bank (2022-23)",
    tags: ["high-frequency", "du-kha", "adjective", "unit-1"],
    created_at: "2026-11-25T00:00:00Z",
    updated_at: "2026-11-25T00:00:00Z",
    content_version: 1
  },
  {
    id: "kha_eng_u1_002",
    subject: "English Language",
    section: "vocabulary",
    admission_unit: "kha",
    lesson_unit: "Unit 1",
    sort_order: 2,
    word: "Pragmatic",
    part_of_speech: "adjective",
    meaning_bn: "বাস্তবধর্মী, বাস্তবসম্মত ও প্রায়োগিক",
    meaning_en: "Dealing with things sensibly and realistically based on practical considerations",
    synonyms: ["Practical", "Realistic", "Sensible", "Hard-headed"],
    antonyms: ["Idealistic", "Impractical", "Theoretical", "Unrealistic"],
    example: "A pragmatic approach is essential when solving socioeconomic challenges.",
    source: "DU 'Kha' Unit & GST Cluster Entrance Exam",
    tags: ["high-frequency", "du-kha", "adjective", "unit-1"],
    created_at: "2026-11-25T00:00:00Z",
    updated_at: "2026-11-25T00:00:00Z",
    content_version: 1
  },
  {
    id: "kha_eng_u1_003",
    subject: "English Language",
    section: "vocabulary",
    admission_unit: "kha",
    lesson_unit: "Unit 1",
    sort_order: 3,
    word: "Benevolent",
    part_of_speech: "adjective",
    meaning_bn: "হিতৈষী, পরোপকারী ও দয়ালু",
    meaning_en: "Well-meaning, kindly, and serving a charitable rather than a profit-making purpose",
    synonyms: ["Kind-hearted", "Altruistic", "Generous", "Magnanimous"],
    antonyms: ["Malevolent", "Spiteful", "Selfish", "Cruel"],
    example: "The university founder was recognized for his benevolent contributions to higher education.",
    source: "Dhaka University 'Kha' Unit Question Bank (2021-22)",
    tags: ["high-frequency", "du-kha", "adjective", "unit-1"],
    created_at: "2026-11-25T00:00:00Z",
    updated_at: "2026-11-25T00:00:00Z",
    content_version: 1
  },
  {
    id: "kha_eng_u2_001",
    subject: "English Language",
    section: "vocabulary",
    admission_unit: "kha",
    lesson_unit: "Unit 2",
    sort_order: 1,
    word: "Eloquent",
    part_of_speech: "adjective",
    meaning_bn: "বাগ্মী, প্রাঞ্জল ও সুবক্তা",
    meaning_en: "Fluent or persuasive in speaking or writing",
    synonyms: ["Articulate", "Fluent", "Persuasive", "Expressive"],
    antonyms: ["Inarticulate", "Hesitant", "Tongue-tied"],
    example: "Her eloquent speech inspired thousands of admission candidates.",
    source: "DU 'Kha' Unit Admission Test",
    tags: ["high-frequency", "du-kha", "adjective", "unit-2"],
    created_at: "2026-11-25T00:00:00Z",
    updated_at: "2026-11-25T00:00:00Z",
    content_version: 1
  },
  {
    id: "kha_eng_u2_002",
    subject: "English Language",
    section: "vocabulary",
    admission_unit: "kha",
    lesson_unit: "Unit 2",
    sort_order: 2,
    word: "Resilient",
    part_of_speech: "adjective",
    meaning_bn: "স্থিতিস্থাপক, কষ্টসহিষ্ণু ও দ্রুত ঘুরে দাঁড়াতে সক্ষম",
    meaning_en: "Able to withstand or recover quickly from difficult conditions",
    synonyms: ["Tough", "Tenacious", "Durable", "Adaptable"],
    antonyms: ["Fragile", "Vulnerable", "Weak"],
    example: "Admission fighters need to be resilient in the face of setbacks.",
    source: "DU 'Kha' Unit & University Admission Bank",
    tags: ["high-frequency", "du-kha", "adjective", "unit-2"],
    created_at: "2026-11-25T00:00:00Z",
    updated_at: "2026-11-25T00:00:00Z",
    content_version: 1
  },
  {
    id: "kha_eng_u3_001",
    subject: "English Language",
    section: "vocabulary",
    admission_unit: "kha",
    lesson_unit: "Unit 3",
    sort_order: 1,
    word: "Tenacious",
    part_of_speech: "adjective",
    meaning_bn: "নাছোড়বান্দা, দৃঢ়সংকল্প ও একনিষ্ঠ",
    meaning_en: "Tending to keep a firm hold of something; clinging or adhering closely",
    synonyms: ["Persistent", "Determined", "Persevering", "Stubborn"],
    antonyms: ["Yielding", "Surrendering", "Weak"],
    example: "His tenacious efforts earned him a top place in the merit list.",
    source: "DU 'Kha' Unit Question Bank",
    tags: ["high-frequency", "du-kha", "adjective", "unit-3"],
    created_at: "2026-11-25T00:00:00Z",
    updated_at: "2026-11-25T00:00:00Z",
    content_version: 1
  },
  ...VOCAB_QUESTION_ITEMS
];

// Helper to extract lesson units ordered by sort_order and then lesson_unit
function getVocabLessonUnits() {
  const items = VOCAB_ITEMS.filter(item => 
    (!item.admission_unit || item.admission_unit === "kha") &&
    (!item.section || item.section === "vocabulary")
  );

  const groupMap = new Map();
  items.forEach(item => {
    const key = item.lesson_unit || "Unit 1";
    if (!groupMap.has(key)) {
      const match = key.match(/\d+/);
      const unitOrder = match ? parseInt(match[0], 10) : (item.sort_order ?? 1);
      groupMap.set(key, {
        lesson_unit: key,
        sort_order: unitOrder,
        words: []
      });
    }
    const group = groupMap.get(key);
    group.words.push(item);
  });

  // Strict ordering by sort_order, then lesson_unit
  const sorted = Array.from(groupMap.values()).sort((a, b) => {
    if (a.sort_order !== b.sort_order) {
      return a.sort_order - b.sort_order;
    }
    return a.lesson_unit.localeCompare(b.lesson_unit, undefined, { numeric: true });
  });

  // Sort words inside each unit by sort_order then word
  sorted.forEach(u => {
    u.words.sort((a, b) => {
      if ((a.sort_order ?? 0) !== (b.sort_order ?? 0)) {
        return (a.sort_order ?? 0) - (b.sort_order ?? 0);
      }
      return (a.word || "").localeCompare(b.word || "");
    });
  });

  return sorted;
}

// ==============================================================================
// SUBJECT, CHAPTER & CONCEPT HIERARCHY MAP
// ==============================================================================
const SUBJECT_CHAPTERS_MAP = {
  general_math: {
    name: "সাধারণ গণিত",
    chapters: [
      {
        id: "math_ch1",
        title: "বীজগণিতীয় সূত্রাবলী ও রাশি",
        concepts: [
          { id: "all", title: "অধ্যায়ের সকল কনসেপ্ট" },
          { id: "formula_4ab", title: "4ab ও 2(a²+b²) এর অনুসিদ্ধান্ত" },
          { id: "factorization", title: "উৎপাদকে বিশ্লেষণ ও দ্বিঘাত রাশি" }
        ]
      },
      {
        id: "math_ch2",
        title: "সেট ও ফাংশন",
        concepts: [
          { id: "all", title: "অধ্যায়ের সকল কনসেপ্ট" },
          { id: "set_operations", title: "সংযোগ ও ছেদ সেট (Union & Intersection)" },
          { id: "domain_range", title: "ফাংশনের ডোমেন ও রেঞ্জ" }
        ]
      },
      {
        id: "math_ch3",
        title: "ত্রিকোণমিতিক অনুপাত ও অভেদ",
        concepts: [
          { id: "all", title: "অধ্যায়ের সকল কনসেপ্ট" },
          { id: "trig_identity", title: "ত্রিকোণমিতিক অভেদাবলী ও মান" }
        ]
      }
    ]
  },
  physics: {
    name: "পদার্থবিজ্ঞান",
    chapters: [
      {
        id: "phys_ch1",
        title: "বল ও গতি (Force & Motion)",
        concepts: [
          { id: "all", title: "অধ্যায়ের সকল কনসেপ্ট" },
          { id: "newton_second_law", title: "নিউটনের দ্বিতীয় সূত্র ও ত্বরণ (F = ma)" },
          { id: "momentum", title: "ভরবেগ সংরক্ষণ সূত্র" }
        ]
      },
      {
        id: "phys_ch2",
        title: "কাজ, শক্তি ও ক্ষমতা",
        concepts: [
          { id: "all", title: "অধ্যায়ের সকল কনসেপ্ট" },
          { id: "work_energy", title: "কাজ ও গতিশক্তি উপপাদ্য" },
          { id: "efficiency", title: "কর্মদক্ষতা (Efficiency) ও ক্ষমতা" }
        ]
      },
      {
        id: "phys_ch3",
        title: "আলোর প্রতিফলন ও প্রতিসরণ",
        concepts: [
          { id: "all", title: "অধ্যায়ের সকল কনসেপ্ট" },
          { id: "refraction_index", title: "প্রতিসরাঙ্ক ও স্নেলের সূত্র" }
        ]
      }
    ]
  },
  chemistry: {
    name: "রসায়ন",
    chapters: [
      {
        id: "chem_ch1",
        title: "দ্রবণ ও মোলারিটি (Solutions)",
        concepts: [
          { id: "all", title: "অধ্যায়ের সকল কনসেপ্ট" },
          { id: "molarity_formula", title: "মোলারিটির আদর্শ হিসাব (S = 1000w / MV)" },
          { id: "ppm_concentration", title: "পিপিএম (ppm) ও শতাংশ ঘনমাত্রা" }
        ]
      },
      {
        id: "chem_ch2",
        title: "পর্যায় সারণি ও মৌলের ধর্ম",
        concepts: [
          { id: "all", title: "অধ্যায়ের সকল কনসেপ্ট" },
          { id: "ionization_energy", title: "আয়নীকরণ শক্তি ও ইলেকট্রন আসক্তি" }
        ]
      }
    ]
  },
  higher_math: {
    name: "উচ্চতর গণিত",
    chapters: [
      {
        id: "hmath_ch1",
        title: "ক্যালকুলাস ও যোগজীকরণ",
        concepts: [
          { id: "all", title: "অধ্যায়ের সকল কনসেপ্ট" },
          { id: "indefinite_integral", title: "অনির্দিষ্ট যোগজ (Power Rule)" },
          { id: "definite_integral", title: "নির্দিষ্ট যোগজ ও ক্ষেত্রফল" }
        ]
      },
      {
        id: "hmath_ch2",
        title: "স্থানাঙ্ক জ্যামিতি ও সরলরেখা",
        concepts: [
          { id: "all", title: "অধ্যায়ের সকল কনসেপ্ট" },
          { id: "slope_line", title: "ঢাল ও সরলরেখার সমীকরণ" }
        ]
      }
    ]
  },
  biology: {
    name: "জীববিজ্ঞান",
    chapters: [
      {
        id: "bio_ch1",
        title: "কোষ বিভাজন (Cell Division)",
        concepts: [
          { id: "all", title: "অধ্যায়ের সকল কনসেপ্ট" },
          { id: "mitosis_anaphase", title: "মাইটোসিস গতিপর্যায় (অ্যানাফেজ)" },
          { id: "meiosis_crossing", title: "মিয়োসিস ক্রসিং ওভার ও প্রকরণ" }
        ]
      },
      {
        id: "bio_ch2",
        title: "জীবপ্রযুক্তি ও জিনতত্ত্ব",
        concepts: [
          { id: "all", title: "অধ্যায়ের সকল কনসেপ্ট" },
          { id: "dna_replication", title: "ডিএনএ অনুলিপন ও জিনোটাইপ" }
        ]
      }
    ]
  },
  ict: {
    name: "তথ্য ও যোগাযোগ প্রযুক্তি",
    chapters: [
      {
        id: "ict_ch1",
        title: "সংখ্যা পদ্ধতি ও ডিজিটাল লজিক",
        concepts: [
          { id: "all", title: "অধ্যায়ের সকল কনসেপ্ট" },
          { id: "binary_hex_conversion", title: "বাইনারি থেকে হেক্সাডেসিমেল রূপান্তর" },
          { id: "logic_gates", title: "লজিক গেট ও বুলিয়ান সমীকরণ" }
        ]
      }
    ]
  },
  accounting: {
    name: "হিসাববিজ্ঞান",
    chapters: [
      {
        id: "acc_ch1",
        title: "আর্থিক বিবরণী ও সমন্বয়",
        concepts: [
          { id: "all", title: "অধ্যায়ের সকল কনসেপ্ট" },
          { id: "acc_profit_loss", title: "আয়-ব্যয় ও নিট লাভ নির্ণয়" },
          { id: "acc_balance_sheet", title: "সম্পদ ও দায়ের সমীকরণ" }
        ]
      }
    ]
  },
  business_org: {
    name: "ব্যবসায় সংগঠন",
    chapters: [
      {
        id: "bus_ch1",
        title: "ব্যবস্থাপনার মূলনীতি ও সংগঠন",
        concepts: [
          { id: "all", title: "অধ্যায়ের সকল কনসেপ্ট" },
          { id: "bus_principles", title: "হেনরি ফেয়লের ১৪টি নীতিমালা" }
        ]
      }
    ]
  },
  bangla_2: {
    name: "বাংলা ২য় পত্র",
    chapters: [
      {
        id: "ban_ch1",
        title: "ব্যাকরণ ও সমাস",
        concepts: [
          { id: "all", title: "অধ্যায়ের সকল কনসেপ্ট" },
          { id: "ban_samash", title: "প্রাদি ও তৎপুরুষ সমাস নির্ণয়" },
          { id: "ban_sandhi", title: "সন্ধি বিচ্ছেদ ও প্রত্যয়" }
        ]
      }
    ]
  },
  english_2: {
    name: "English 2nd",
    chapters: [
      {
        id: "eng_ch1",
        title: "Grammar & Syntax",
        concepts: [
          { id: "all", title: "All Concepts" },
          { id: "eng_subject_verb", title: "Subject-Verb Agreement" },
          { id: "eng_preposition", title: "Appropriate Prepositions" }
        ]
      }
    ]
  },
  bd_world: {
    name: "বাংলাদেশ বিষয়াবলী",
    chapters: [
      {
        id: "bd_ch1",
        title: "মুক্তিযুদ্ধ ও সংবিধান",
        concepts: [
          { id: "all", title: "অধ্যায়ের সকল কনসেপ্ট" },
          { id: "bd_constitution", title: "সংবিধানের মূলনীতি ও মৌলিক অধিকার" }
        ]
      }
    ]
  },
  vocabulary: {
    name: "Vocabulary",
    get chapters() {
      return getVocabLessonUnits().map(lu => ({
        id: lu.lesson_unit.toLowerCase().replace(/\s+/g, "_"),
        title: `${lu.lesson_unit} (${lu.words.length} Words)`,
        lesson_unit: lu.lesson_unit,
        sort_order: lu.sort_order,
        concepts: [
          { id: "all", title: `${lu.lesson_unit} - সকল শব্দ (All Words)` },
          ...lu.words.map(w => ({
            id: w.id,
            title: `${w.word} (${w.part_of_speech || 'word'}) - ${w.meaning_bn}`
          }))
        ]
      }));
    }
  }
};

// Rich conceptual questions with KaTeX Math Equations & Twisted variants
const ALL_SAMPLE_QUESTIONS = [
  {
    id: "q_math_1",
    subjectId: "general_math",
    chapterId: "math_ch1",
    conceptId: "formula_4ab",
    category: "সাধারণ গণিত (বীজগণিতীয় সূত্রাবলী)",
    question: "যদি \\(a + b = \\sqrt{7}\\) এবং \\(a - b = \\sqrt{3}\\) হয়, তবে \\(4ab\\) এর মান কত হবে?",
    options: ["2", "4", "5", "7"],
    correctIndex: 1, // '4'
    explanation: `
      <strong>মূল কনসেপ্ট:</strong> বীজগাণিতিক অনুসিদ্ধান্ত অনুসারে:<br>
      \\[ 4ab = (a + b)^2 - (a - b)^2 \\]
      মান বসিয়ে পাই:<br>
      \\[ 4ab = (\\sqrt{7})^2 - (\\sqrt{3})^2 = 7 - 3 = 4 \\]<br>
      <strong>কেন বাকি অপশনগুলো ভুল?</strong><br>
      • <strong>২:</strong> এটি \\(2ab\\) এর মান (\\(\\frac{4}{2} = 2\\))।<br>
      • <strong>৫:</strong> সূত্রের প্রয়োগ ভুল হলে এমন ভ্রান্তি হতে পারে।<br>
      • <strong>৭:</strong> এটি শুধুমাত্র \\((a + b)^2\\) এর মান।
    `,
    twisted: {
      question: "যদি \\(a + b = \\sqrt{7}\\) এবং \\(a - b = \\sqrt{3}\\) হয়, তবে \\(2(a^2 + b^2)\\) এর মান কত?",
      options: ["4", "10", "12", "14"],
      correctIndex: 1, // '10'
      explanation: `
        <strong>টুইস্টেড প্রশ্নের সমাধান:</strong><br>
        অনুরূপ অনুসিদ্ধান্ত অনুসারে:<br>
        \\[ 2(a^2 + b^2) = (a + b)^2 + (a - b)^2 = (\\sqrt{7})^2 + (\\sqrt{3})^2 = 7 + 3 = 10 \\]
        মনে রাখবেন: মাইনাস হলে \\(4ab = 4\\), প্লাস হলে \\(2(a^2 + b^2) = 10\\)।
      `
    }
  },
  {
    id: "q_phys_1",
    subjectId: "physics",
    chapterId: "phys_ch1",
    conceptId: "newton_second_law",
    category: "পদার্থবিজ্ঞান (বল ও গতি)",
    question: "কোনো বস্তুর ওপর প্রযুক্ত মোট বল ধ্রুবক থাকলে এবং বস্তুর ভর দ্বিগুণ করা হলে, ত্বরণ \\(a\\) এর কী পরিবর্তন ঘটবে?",
    options: ["ত্বরণ দ্বিগুণ হবে", "ত্বরণ অর্ধেক হবে", "ত্বরণ চারগুণ বৃদ্ধি পাবে", "ত্বরণ অপরিবর্তিত থাকবে"],
    correctIndex: 1, // অর্ধেক
    explanation: `
      <strong>মূল কনসেপ্ট:</strong> নিউটনের গতির দ্বিতীয় সূত্রানুসারে:<br>
      \\[ F = ma \\implies a = \\frac{F}{m} \\]<br>
      যেহেতু প্রযুক্ত বল \\(F\\) অপরিবর্তিত, তাই ত্বরণ ভরের ব্যস্তানুপাতিক (\\(a \\propto \\frac{1}{m}\\))।<br>
      অতএব, ভর দ্বিগুণ (\\(2m\\)) করা হলে ত্বরণ অর্ধেক (\\(\\frac{1}{2}\\)) হয়ে যাবে।<br><br>
      <strong>কেন বাকি অপশনগুলো ভুল?</strong><br>
      • <strong>ত্বরণ দ্বিগুণ:</strong> ভর অর্ধেক করলে ত্বরণ দ্বিগুণ হতো।<br>
      • <strong>চারগুণ:</strong> বলের পরিবর্তন ছাড়াই চারগুণ হওয়া পদার্থবিজ্ঞানের নিয়মের পরিপন্থী।
    `,
    twisted: {
      question: "যদি একটি চলমান বস্তুর ত্বরণ দ্বিগুণ করতে হয় কিন্তু ভর অপরিবর্তিত থাকে, তবে প্রযুক্ত বল কত করতে হবে?",
      options: ["অর্ধেক", "দ্বিগুণ", "চারগুণ", "শূন্য"],
      correctIndex: 1, // দ্বিগুণ
      explanation: "\\[ F = ma \\] অনুসারে ভর অপরিবর্তিত থাকলে ত্বরণ দ্বিগুণ করতে প্রযুক্ত বল \\(F\\) দ্বিগুণ করতে হবে।"
    }
  },
  {
    id: "q_hmath_1",
    subjectId: "higher_math",
    chapterId: "hmath_ch1",
    conceptId: "indefinite_integral",
    category: "উচ্চতর গণিত (ক্যালকুলাস ও যোগজীকরণ)",
    question: "যোগজ \\(\\int (3x^2 + 2x - 5) \\, dx\\) এর মান কোনটি?",
    options: [
      "\\(x^3 + x^2 - 5x + c\\)",
      "\\(6x + 2 + c\\)",
      "\\(3x^3 + 2x^2 - 5x + c\\)",
      "\\(\\frac{x^3}{3} + \\frac{x^2}{2} - 5x + c\\)"
    ],
    correctIndex: 0,
    explanation: `
      <strong>মূল কনসেপ্ট:</strong> যোগজীকরণের ঘাতের নিয়ম অনুসারে:<br>
      \\[ \\int x^n \\, dx = \\frac{x^{n+1}}{n+1} + c \\]<br>
      প্রদত্ত সমীকরণে:<br>
      \\[ \\int 3x^2 dx + \\int 2x dx - \\int 5 dx = 3\\left(\\frac{x^3}{3}\\right) + 2\\left(\\frac{x^2}{2}\\right) - 5x + c = x^3 + x^2 - 5x + c \\]<br>
      <strong>ভুল অপশনের কারণ:</strong><br>
      • <strong>\\(6x + 2\\):</strong> এটি যোগজীকরণ নয়, এটি হলো অন্তরীকরণ (Derivative)।
    `,
    twisted: {
      question: "নির্দিষ্ট যোগজ \\(\\int_{0}^{2} 3x^2 \\, dx\\) এর মান কত?",
      options: ["6", "8", "12", "24"],
      correctIndex: 1, // 8
      explanation: "\\[ \\int_{0}^{2} 3x^2 dx = [x^3]_{0}^{2} = 2^3 - 0 = 8 \\]"
    }
  },
  {
    id: "q_chem_1",
    subjectId: "chemistry",
    chapterId: "chem_ch1",
    conceptId: "molarity_formula",
    category: "রসায়ন (দ্রবণ ও মোলারিটি)",
    question: "\\(250 \\text{ mL}\\) দ্রবণে \\(10.6 \\text{ g } \\text{Na}_2\\text{CO}_3\\) দ্রবীভূত থাকলে দ্রবণের মোলারিটি \\(S\\) কত?",
    options: ["\\(0.2 \\text{ M}\\)", "\\(0.4 \\text{ M}\\)", "\\(0.5 \\text{ M}\\)", "\\(1.0 \\text{ M}\\)"],
    correctIndex: 1, // 0.4 M
    explanation: `
      <strong>মূল কনসেপ্ট:</strong> মোলারিটির আদর্শ সূত্র:<br>
      \\[ S = \\frac{1000 \\times w}{M \\times V} \\]<br>
      এখানে, ভর \\(w = 10.6 \\text{ g}\\), আয়তন \\(V = 250 \\text{ mL}\\), এবং \\(\\text{Na}_2\\text{CO}_3\\) এর আণবিক ভর \\(M = (23 \\times 2) + 12 + (16 \\times 3) = 106\\)।<br>
      মান বসিয়ে পাই:<br>
      \\[ S = \\frac{1000 \\times 10.6}{106 \\times 250} = \\frac{10600}{26500} = 0.4 \\text{ M} \\]
    `,
    twisted: {
      question: "\\(1 \\text{ L}\\) ডেসিমোলার (\\(0.1 \\text{ M}\\)) \\(\\text{Na}_2\\text{CO}_3\\) দ্রবণ প্রস্তুত করতে কত গ্রাম দ্রবের প্রয়োজন?",
      options: ["\\(5.3 \\text{ g}\\)", "\\(10.6 \\text{ g}\\)", "\\(21.2 \\text{ g}\\)", "\\(53.0 \\text{ g}\\)"],
      correctIndex: 1, // 10.6 g
      explanation: "\\[ w = \\frac{SMV}{1000} = \\frac{0.1 \\times 106 \\times 1000}{1000} = 10.6 \\text{ g} \\]"
    }
  },
  {
    id: "q_bio_1",
    subjectId: "biology",
    chapterId: "bio_ch1",
    conceptId: "mitosis_anaphase",
    category: "জীববিজ্ঞান (কোষ বিভাজন)",
    question: "মাইটোসিস কোষ বিভাজনের কোন পর্যায়ে ক্রোমোজোমের সেন্ট্রোমিয়ার দুটি ভাগে বিভক্ত হয়ে অপত্য ক্রোমোজোম গঠিত হয়?",
    options: ["প্রোফেজ", "মেটাফেজ", "অ্যানাফেজ", "টেলোফেজ"],
    correctIndex: 2, // অ্যানাফেজ
    explanation: `
      <strong>মূল কনসেপ্ট:</strong> অ্যানাফেজ (গতিপর্যায়)-এর শুরুতে প্রতিটি সেন্ট্রোমিয়ার লম্বালম্বিভাবে বিভক্ত হয়। ফলে প্রতিটি ক্রোমাটিড একটি পূর্ণাঙ্গ অপত্য ক্রোমোজোমে পরিণত হয় এবং মেরু অঞ্চলের দিকে চলতে থাকে (V, L, J, I আকৃতি ধারণ করে)।<br><br>
      <strong>কেন বাকি অপশনগুলো ভুল?</strong><br>
      • <strong>মেটাফেজ:</strong> এই ধাপে ক্রোমোজোমগুলো বিষুবীয় অঞ্চলে বিন্যস্ত থাকে এবং সর্বাধিক খাটো ও মোটা হয়।<br>
      • <strong>টেলোফেজ:</strong> এই ধাপে অপত্য ক্রোমোজোম মেরুতে পৌঁছে নিউক্লিয়ার মেমব্রেন পুনর্গঠিত হয়।
    `,
    twisted: {
      question: "মাইটোসিসের মেটাফেজ ধাপে ক্রোমোজোমের সেন্ট্রোমিয়ারের সাথে স্পিন্ডল তন্তুর সংযোগস্থলকে কী বলে?",
      options: ["ক্রোমোমিয়ার", "কাইনেটোকোর", "স্যাটেলাইট", "টেলোমিয়ার"],
      correctIndex: 1, // কাইনেটোকোর
      explanation: "সেন্ট্রোমিয়ারে অবস্থিত প্রোটিন নির্মিত চাকতি সদৃশ কাইনেটোকোরের সাথেই ক্রোমোজোমাল তন্তুগুলো যুক্ত থাকে।"
    }
  },
  {
    id: "q_bangla_1",
    subjectId: "bangla_2",
    chapterId: "ban_ch1",
    conceptId: "ban_samash",
    category: "বাংলা ২য় পত্র (ব্যাকরণ ও সমাস)",
    question: "‘অনুতাপ’ কোন সমাসের যথার্থ উদাহরণ?",
    options: ["প্রাদি সমাস", "উপপদ তৎপুরুষ", "নঞ তৎপুরুষ", "রূপক কর্মধারয়"],
    correctIndex: 0, // প্রাদি সমাস
    explanation: `
      <strong>মূল কনসেপ্ট:</strong> প্র, পরা, অপ, অনু ইত্যাদি প্রাদি উপসর্গের সাথে কৃৎ-প্রত্যয়সাধিত পদের সমাস হলে তাকে <strong>প্রাদি সমাস</strong> বলে (যেমন: অনুতে যে তাপ = অনুতাপ; প্র যে বচন = প্রবচন)।<br><br>
      <strong>কেন বাকি অপশনগুলো ভুল?</strong><br>
      • <strong>উপপদ তৎপুরুষ:</strong> কৃদন্ত পদের পূর্বে উপপদ বসতে হয় (যেমন: পঙ্কে জন্মে যা = পঙ্কজ)।<br>
      • <strong>নঞ তৎপুরুষ:</strong> না-বাচক উপসর্গ বা অব্যয় যুক্ত হয় (যেমন: নয় চেনা = অচেনা)।
    `,
    twisted: {
      question: "‘প্রভাত’ (প্রকৃষ্টরূপে ভাত/আলোকিত) কোন সমাসের উদাহরণ?",
      options: ["প্রাদি সমাস", "অব্যয়ীভাব", "কর্মধারয়", "দ্বিগু"],
      correctIndex: 0,
      explanation: "‘প্র’ উপসর্গযোগে গঠিত হওয়ায় এটিও প্রাদি সমাসের উদাহরণ।"
    }
  },
  {
    id: "q_eng_1",
    subjectId: "english_2",
    chapterId: "eng_ch1",
    conceptId: "eng_subject_verb",
    category: "English 2nd (Subject-Verb Agreement)",
    question: "Choose the correct sentence following formal grammar rules:",
    options: [
      "Neither the principal nor the teachers was present in the meeting.",
      "Neither the principal nor the teachers were present in the meeting.",
      "Neither the principal or the teachers was present in the meeting.",
      "Neither the principal nor the teachers has been present in the meeting."
    ],
    correctIndex: 1,
    explanation: `
      <strong>Core Rule:</strong> When two subjects are connected by <em>neither... nor</em> or <em>either... or</em>, the verb agrees in number and person with the <strong>closer subject</strong> (the proximity rule).<br>
      Here, 'teachers' is plural and closest to the verb, so the plural verb <strong>were</strong> must be used.<br><br>
      <strong>Why others are wrong?</strong><br>
      • Option 1 & 4 use singular verbs ('was', 'has been') which violate agreement with 'teachers'.<br>
      • Option 3 pairs 'neither' with 'or', which is a correlative conjunction error.
    `,
    twisted: {
      question: "Choose the correct form: 'Either the students or the headmaster _____ coming today.'",
      options: ["is", "are", "were", "have"],
      correctIndex: 0, // is
      explanation: "The closest subject is 'the headmaster' (singular), so the verb must be singular 'is'."
    }
  },
  {
    id: "q_ict_1",
    subjectId: "ict",
    chapterId: "ict_ch1",
    conceptId: "binary_hex_conversion",
    category: "তথ্য ও যোগাযোগ প্রযুক্তি (সংখ্যা পদ্ধতি)",
    question: "বাইনারি সংখ্যা \\((11011)_2\\) এর সমতুল্য হেক্সাডেসিমেল মান কোনটি?",
    options: ["\\((1B)_{16}\\)", "\\((27)_{16}\\)", "\\((1D)_{16}\\)", "\\((33)_{16}\\)"],
    correctIndex: 0, // 1B
    explanation: `
      <strong>মূল কনসেপ্ট:</strong> বাইনারি থেকে হেক্সাডেসিমেলে রূপান্তর করতে ডানদিক থেকে ৪-বিট করে গ্রুপ করতে হয়:<br>
      \\(11011_2 \\implies 0001 \\quad 1011\\)<br>
      • \\(0001_2 = 1_{10} = 1_{16}\\)<br>
      • \\(1011_2 = 8 + 2 + 1 = 11_{10} = B_{16}\\)<br>
      সুতরাং সমতুল্য হেক্সাডেসিমেল মান হলো \\((1B)_{16}\\)।
    `,
    twisted: {
      question: "হেক্সাডেসিমেল সংখ্যা \\((A)_{16}\\) এর বাইনারি রূপ কোনটি?",
      options: ["\\(1001_2\\)", "\\(1010_2\\)", "\\(1011_2\\)", "\\(1100_2\\)"],
      correctIndex: 1, // 1010
      explanation: "\\(A_{16} = 10_{10} = (1010)_2\\)।"
    }
  },
  {
    id: "q_acc_1",
    subjectId: "accounting",
    chapterId: "acc_ch1",
    conceptId: "acc_profit_loss",
    category: "হিসাববিজ্ঞান (আর্থিক বিবরণী)",
    question: "মোট লাভ \\(৫০,০০০\\) টাকা, পরিচালন ব্যয় \\(১৫,০০০\\) টাকা এবং ব্যাংক সুদ আয় \\(২,০০০\\) টাকা হলে নিট পরিচালন মুনাফা কত?",
    options: ["\\(৩৫,০০০\\) টাকা", "\\(৩৭,০০০\\) টাকা", "\\(৩২,০০০\\) টাকা", "\\(৬৫,০০০\\) টাকা"],
    correctIndex: 0, // ৩৫,০০০ টাকা
    explanation: `
      <strong>মূল কনসেপ্ট:</strong><br>
      \\[ \\text{নিট পরিচালন মুনাফা} = \\text{মোট লাভ} - \\text{পরিচালন ব্যয়} \\]<br>
      এখানে, \\(৫০,০০০ - ১৫,০০০ = ৩৫,০০০\\) টাকা। মনে রাখবেন, ব্যাংক সুদ আয় হলো অপরিচালন আয়, তাই পরিচালন মুনাফা বের করতে এটি যুক্ত হবে না।
    `,
    twisted: {
      question: "যদি নিট মুনাফা বের করতে বলা হয়, তবে পূর্বোক্ত অংকে নিট মুনাফা কত হবে?",
      options: ["\\(৩৫,০০০\\) টাকা", "\\(৩৭,০০০\\) টাকা", "\\(৩২,০০০\\) টাকা", "\\(৫০,০০০\\) টাকা"],
      correctIndex: 1, // ৩৭,০০০ টাকা
      explanation: "নিট মুনাফা = পরিচালন মুনাফা (৩৫,০০০) + অপরিচালন আয় (২,০০০) = ৩৭,০০০ টাকা।"
    }
  },
  {
    id: "q_bd_1",
    subjectId: "bd_world",
    chapterId: "bd_ch1",
    conceptId: "bd_constitution",
    category: "বাংলাদেশ বিষয়াবলী (সংবিধান)",
    question: "গণপ্রজাতন্ত্রী বাংলাদেশের সংবিধানের কোন অনুচ্ছেদে ‘আইনের দৃষ্টিতে সমতা’ ও সকল নাগরিকের সমঅধিকার নিশ্চিত করা হয়েছে?",
    options: ["অনুচ্ছেদ ২৭", "অনুচ্ছেদ ২৮", "অনুচ্ছেদ ৩১", "অনুচ্ছেদ ৩২"],
    correctIndex: 0, // ২৭
    explanation: `
      <strong>মূল কনসেপ্ট:</strong> সংবিধানের ৩য় ভাগের (মৌলিক অধিকার) <strong>অনুচ্ছেদ ২৭</strong> এ বলা হয়েছে: 'সকল নাগরিক আইনের দৃষ্টিতে সমান এবং আইনের সমান আশ্রয় লাভের অধিকারী'।<br><br>
      • অনুচ্ছেদ ২৮: ধর্ম প্রভৃতি কারণে বৈষম্য বিলোপ।<br>
      • অনুচ্ছেদ ৩১: আইনের আশ্রয় লাভের অধিকার।
    `,
    twisted: {
      question: "সংবিধানের ২৮(২) অনুচ্ছেদ অনুযায়ী রাষ্ট্র ও গণজীবনের সর্বস্তরে কাদের সমান অধিকার নিশ্চিত করা হয়েছে?",
      options: ["শ্রমিক ও মালিকের", "নারী ও পুরুষের", "কৃষক ও মেহনতি মানুষের", "সংখ্যালঘু সম্প্রদায়ের"],
      correctIndex: 1, // নারী ও পুরুষের
      explanation: "২৮(২) অনুচ্ছেদে স্পষ্টভাবে নারী ও পুরুষের সমঅধিকারের কথা বলা হয়েছে।"
    }
  },
  {
    id: "q_vocab_1",
    subjectId: "vocabulary",
    chapterId: "unit_1",
    conceptId: "kha_eng_u1_001",
    category: "Vocabulary (Unit 1 - Synonyms)",
    question: "What is the most appropriate SYNONYM for the word 'Amicable'?",
    options: ["Hostile and Aggressive", "Friendly and Cordial", "Arrogant and Proud", "Timid and Fearful"],
    correctIndex: 1,
    explanation: `
      <strong>শব্দার্থ ও কনসেপ্ট:</strong><br>
      • <strong>Amicable (adj):</strong> সৌহার্দ্যপূর্ণ, বন্ধুত্বপূর্ণ ও শান্তিপূর্ণ (characterized by friendliness).<br>
      • <strong>Synonyms:</strong> Friendly, Cordial, Harmonious, Amiable.<br>
      • <strong>Antonyms:</strong> Hostile, Antagonistic, Belligerent.
    `,
    twisted: {
      question: "Which of the following is an ANTONYM of 'Amicable'?",
      options: ["Cordial", "Harmonious", "Hostile", "Affable"],
      correctIndex: 2,
      explanation: "'Hostile' (শত্রুভাবাপন্ন) is the direct antonym of 'Amicable'."
    }
  },
  {
    id: "q_vocab_2",
    subjectId: "vocabulary",
    chapterId: "unit_1",
    conceptId: "kha_eng_u1_002",
    category: "Vocabulary (Unit 1 - Context & Meaning)",
    question: "A person who approaches problems realistically and practically is called:",
    options: ["Pragmatic", "Idealistic", "Dogmatic", "Skeptical"],
    correctIndex: 0,
    explanation: `
      <strong>শব্দার্থ ও কনসেপ্ট:</strong><br>
      • <strong>Pragmatic (adj):</strong> বাস্তবধর্মী বা বাস্তবসম্মত (dealing with things sensibly and realistically).<br>
      • <strong>Example:</strong> 'A pragmatic solution to public transport challenges.'
    `,
    twisted: {
      question: "What is the antonym of 'Pragmatic'?",
      options: ["Practical", "Idealistic / Impractical", "Sensible", "Rational"],
      correctIndex: 1,
      explanation: "'Idealistic' or 'Impractical' is the antonym of 'Pragmatic'."
    }
  },
  {
    id: "q_vocab_3",
    subjectId: "vocabulary",
    chapterId: "unit_2",
    conceptId: "kha_eng_u2_001",
    category: "Vocabulary (Unit 2 - Eloquent)",
    question: "Which word means 'fluent or persuasive in speaking or writing'?",
    options: ["Hesitant", "Eloquent", "Taciturn", "Inarticulate"],
    correctIndex: 1,
    explanation: `
      <strong>শব্দার্থ ও কনসেপ্ট:</strong><br>
      • <strong>Eloquent (adj):</strong> বাগ্মী, প্রাঞ্জল ও সুবক্তা (fluent/expressive speaker).<br>
      • <strong>Synonyms:</strong> Articulate, Fluent, Persuasive.
    `
  }
];

// App State
// Admission-only app. Older installs may still have ssc/hsc/bcs/medical saved.
const savedTarget = localStorage.getItem("conceptmcq_target");
let currentTargetId = "admission";
let currentStreamId = savedTarget === "medical" ? "med_core" : localStorage.getItem("conceptmcq_stream");
if (!TARGET_CONFIGS.admission.streams.some(s => s.id === currentStreamId)) currentStreamId = "a_unit";
localStorage.setItem("conceptmcq_target", currentTargetId);
localStorage.setItem("conceptmcq_stream", currentStreamId);
let currentQuestions = [...ALL_SAMPLE_QUESTIONS];
let currentQIndex = 0;
let userAnswers = {};
let isBlurModeActive = false;
let isEliminationModeActive = false;
let examTimer = null;
let secondsRemaining = 15 * 60; // 15 mins
let currentExamMode = "standard"; // standard | rapid | mistake_bank | bookmarks

// Modal Selection Working State
let modalSelectedTarget = currentTargetId;
let modalSelectedStream = currentStreamId;

// DOM References
const currentTargetBadge = document.getElementById("current-target-badge");
const currentTargetLabel = document.getElementById("current-target-label");
const targetSwitcherBtn = document.getElementById("target-switcher-btn");
const targetModal = document.getElementById("target-modal-backdrop");
const closeTargetModal = document.getElementById("close-target-modal");
const confirmTargetBtn = document.getElementById("confirm-target-btn");
const targetsList = document.getElementById("targets-list");
const activeStreamBadge = document.getElementById("active-stream-badge");
const streamSubtitle = document.getElementById("stream-subtitle");
const subjectsGridContainer = document.getElementById("subjects-grid-container");
const bannerTitle = document.getElementById("banner-title");

// Custom Quiz Builder Elements
const customQuizModal = document.getElementById("custom-quiz-modal-backdrop");
const closeCustomQuizModal = document.getElementById("close-custom-quiz-modal");
const customSubjectSelect = document.getElementById("custom-subject-select");
const customChapterSelect = document.getElementById("custom-chapter-select");
const customConceptSelect = document.getElementById("custom-concept-select");
const startCustomQuizBtn = document.getElementById("start-custom-quiz-btn");
const randomRapidBtn = document.getElementById("random-rapid-btn");
const quizLengthOptions = document.getElementById("quiz-length-options");
let selectedQuizCount = 5;
let selectedQuizDurationMins = 5;

// Views
const dashboardView = document.getElementById("dashboard-view");
const examView = document.getElementById("exam-view");
const resultView = document.getElementById("result-view");

// Exam Elements
const startLiveExamBtn = document.getElementById("start-live-exam-btn");
const exitExamBtn = document.getElementById("exit-exam-btn");
const examQuestionList = document.getElementById("exam-question-list");
const examTimerDisplay = document.getElementById("exam-timer-display");
const timerText = document.getElementById("timer-text");
const examProgressBar = document.getElementById("exam-progress-bar");
const questionProgressLabel = document.getElementById("question-progress-label");
const toggleBlurBtn = document.getElementById("toggle-blur-mode");
const toggleStrikeBtn = document.getElementById("toggle-strikethrough-mode");
const finishExamBtn = document.getElementById("finish-exam-btn");
const retakeExamBtn = document.getElementById("retake-exam-btn");
const backHomeBtn = document.getElementById("back-home-btn");

// Feature Tiles
const tileMistakeBank = document.getElementById("tile-mistake-bank");
const tileBookmarks = document.getElementById("tile-bookmarks");
const tileRapidQuiz = document.getElementById("tile-rapid-quiz");

// Toast Notification Helper (Sleek Slim Bar / 10MS Standard)
function showToast(message, type = "info") {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    container.className = "toast-container";
    // In the top layer, so banners also show over open sheets
    container.popover = "manual";
    document.body.appendChild(container);
  }
  if (container.showPopover) {
    if (container.matches(":popover-open")) container.hidePopover();
    container.showPopover();
  }

  // Clear existing toasts to prevent stacking bloat
  container.innerHTML = "";

  const icons = {
    info: icon("info", 18),
    success: icon("circle-check", 18),
    warning: icon("triangle-alert", 18)
  };

  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `${icons[type] || icons.info}<span>${message}</span>`;
  toast.setAttribute("role", "status");
  toast.addEventListener("click", () => toast.remove());
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = "toastOut 0.25s forwards";
    setTimeout(() => toast.remove(), 250);
  }, 3200);
}

// Math rendering: KaTeX is downloaded only when something on the page needs it
const KATEX_BASE = "https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/";
let katexLoading = null;

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

function loadKatex() {
  if (!katexLoading) {
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = KATEX_BASE + "katex.min.css";
    document.head.appendChild(css);
    katexLoading = loadScript(KATEX_BASE + "katex.min.js")
      .then(() => loadScript(KATEX_BASE + "contrib/auto-render.min.js"))
      .catch(err => {
        katexLoading = null; // offline: try again next time
        throw err;
      });
  }
  return katexLoading;
}

function renderMath() {
  if (!window.renderMathInElement) {
    if (/\\\(|\\\[|\$/.test(document.querySelector("main").textContent)) {
      loadKatex().then(renderMath).catch(err => console.warn("KaTeX load error:", err));
    }
    return;
  }
  {
    try {
      window.renderMathInElement(document.body, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "\\[", right: "\\]", display: true },
          { left: "\\(", right: "\\)", display: false },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false
      });
    } catch (e) {
      console.warn("KaTeX render error:", e);
    }
  }
}

// ==============================================================================
// INITIALIZATION
// ==============================================================================
function init() {
  renderTargetUI();
  setupEventListeners();
  renderTargetModal();
  fetchVocabItemsFromSupabase();

  if (!localStorage.getItem("conceptmcq_visited")) {
    openTargetModal(0);
    localStorage.setItem("conceptmcq_visited", "true");
  }

  // Supabase features stay asleep until they are switched on in js/config.js
  cloud.on(() => {
    renderTargetUI();
    refreshQuestionCounts();
  });
  cloud.start();
  if (FEATURES.questionBank) cloud.bank.loadCounts().then(() => { renderTargetUI(); refreshQuestionCounts(); });

  // Initial Math pass
  setTimeout(renderMath, 400);
}

async function fetchVocabItemsFromSupabase() {
  if (typeof supabaseClient !== "undefined" && supabaseClient) {
    try {
      const { data, error } = await supabaseClient
        .from('vocab_items')
        .select('*')
        .eq('admission_unit', 'kha')
        .order('sort_order', { ascending: true })
        .order('lesson_unit', { ascending: true });
      if (!error && data && data.length > 0) {
        const rows = data.map(d => d.question
          ? { ...d, correctIndex: d.correct_index, correctIndices: d.correct_indices }
          : d);
        const serverIds = new Set(rows.map(d => d.id));
        VOCAB_ITEMS = [...rows, ...VOCAB_QUESTION_ITEMS.filter(q => !serverIds.has(q.id))];
        const container = document.getElementById("vocab-lesson-units-list");
        if (container && !container.closest(".modal-backdrop.hidden")) {
          renderVocabularyLessonUnits();
        }
      }
    } catch (e) {
      console.warn("Using offline VOCAB_ITEMS", e);
    }
  }
}

// Render Target Header, Streams, and Subject Cards
function renderTargetUI() {
  if (!bannerTitle || !subjectsGridContainer) return;
  const target = TARGET_CONFIGS[currentTargetId] || TARGET_CONFIGS.admission;
  if (currentTargetBadge) currentTargetBadge.textContent = target.codeBadge;

  if (!target.streams.some(s => s.id === currentStreamId)) {
    currentStreamId = target.streams[0].id;
    localStorage.setItem("conceptmcq_stream", currentStreamId);
  }

  // A student who picked a second unit (বিভাগ পরিবর্তন) sees just those two tabs
  const tabStreams = access.unitTabs(target.streams);
  if (!tabStreams.some(s => s.id === currentStreamId)) {
    currentStreamId = tabStreams[0].id;
    localStorage.setItem("conceptmcq_stream", currentStreamId);
  }

  const streamObj = target.streams.find(s => s.id === currentStreamId) || target.streams[0];

  // Header Title
  if (currentTargetLabel) {
    if (target.streams.length > 1 && streamObj) {
      currentTargetLabel.textContent = `${target.label} • ${streamObj.label}`;
    } else {
      currentTargetLabel.textContent = target.label;
    }
  }

  // Dynamic Banner Title reflecting the selected unit
  bannerTitle.textContent = streamObj.banner;
  if (currentTargetBadge) currentTargetBadge.textContent = streamObj.short;

  // Active Stream Badge & Subtitle above Subjects
  if (activeStreamBadge) {
    if (target.streams.length > 1 && streamObj) {
      activeStreamBadge.textContent = streamObj.label;
      activeStreamBadge.style.display = "inline-flex";
    } else {
      activeStreamBadge.style.display = "none";
    }
  }

  if (streamSubtitle) {
    if (target.streams.length > 1 && streamObj) {
      streamSubtitle.textContent = `${streamObj.label} • সিলেবাস অনুযায়ী অধ্যায়ভিত্তিক প্রস্তুতি ও মডেল টেস্ট`;
    } else {
      streamSubtitle.textContent = `পূর্ণাঙ্গ সিলেবাস অনুযায়ী বিষয়ভিত্তিক প্রস্তুতি ও মডেল টেস্ট`;
    }
  }

  // Update folder tabs in Main Card
  const streamFolderTabs = document.getElementById("stream-folder-tabs");
  if (streamFolderTabs && tabStreams.length > 0) {
    streamFolderTabs.innerHTML = tabStreams.map(stream => `
      <button class="folder-tab ${stream.id === currentStreamId ? 'active' : ''} ${access.canOpen('admission', stream.id) ? '' : 'locked'}" data-stream="${stream.id}">${stream.label}${access.canOpen('admission', stream.id) ? '' : icon('lock', 13)}</button>
    `).join("");
    streamFolderTabs.querySelectorAll(".folder-tab").forEach(tab => {
      tab.addEventListener("click", () => {
        streamFolderTabs.querySelectorAll(".folder-tab").forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        const sId = tab.dataset.stream;
        if (sId && !access.guard("admission", sId)) return renderTargetUI();
        if (sId) {
          currentStreamId = sId;
          localStorage.setItem("conceptmcq_stream", currentStreamId);
          renderTargetUI();
        }
      });
    });
  } else {
    document.querySelectorAll(".folder-tab").forEach(tab => {
      tab.classList.toggle("active", tab.dataset.stream === currentStreamId);
    });
  }

  const unitCount = document.getElementById("exam-question-count");
  if (unitCount) unitCount.textContent = toBnNum(unitQuestionTotal());

  // Subject Cards (10MS Pastel Circular Icons)
  const subjects = target.subjects[currentStreamId] || target.subjects[target.streams[0]?.id] || [];
  subjectsGridContainer.innerHTML = subjects.map(sub => `
    <button type="button" class="subject-card ${hasSubjectContent(sub.id) ? '' : 'is-soon'}" data-subject="${sub.id}" data-name="${sub.name}">
      <span class="subject-icon-box">
        ${icon(SUBJECT_ICONS[sub.id] || "book-open", 22)}
      </span>
      <span class="subject-name">${sub.name}</span>
      ${hasSubjectContent(sub.id) ? "" : '<span class="subject-soon">শীঘ্রই</span>'}
    </button>
  `).join("");

  subjectsGridContainer.querySelectorAll(".subject-card").forEach(card => {
    card.addEventListener("click", () => {
      const subId = card.dataset.subject;
      if (subId === "vocabulary") {
        navigateTo("/vocabulary/units");
      } else if (!hasSubjectContent(subId)) {
        showToast(`${card.dataset.name}: প্রশ্ন শীঘ্রই যোগ হবে`, "info");
      } else if (SUBJECT_CHAPTERS_MAP[subId] && !(FEATURES.questionBank && cloud.bank.totals([subId]).total)) {
        openCustomQuizModal(subId);  // chapter quizzes use built-in questions only
      } else {
        startSubjectExam(subId, card.dataset.name);
      }
    });
  });
}

// The selected unit's subjects; its Bangla and English also cover the 2nd paper
function getUnitSubjects() {
  const subjects = TARGET_CONFIGS.admission.subjects[currentStreamId] || [];
  const secondPaper = { bangla_1: "bangla_2", english_1: "english_2" };
  const list = [];
  const add = (id, name) => {
    if (!list.some(s => s.id === id)) list.push({ id, name });
  };
  subjects.forEach(s => {
    const second = secondPaper[s.id];
    if (!second || hasSubjectContent(s.id)) add(s.id, s.name);
    if (second && SUBJECT_CHAPTERS_MAP[second]) add(second, SUBJECT_CHAPTERS_MAP[second].name);
  });
  return list;
}

// Vocabulary's previous-year questions, shaped for the exam screen (single answer only)
function getPastQuestions() {
  if (!getUnitSubjects().some(s => s.id === "vocabulary")) return [];
  return VOCAB_ITEMS
    .filter(i => i.question && i.options && !(i.correctIndices?.length > 1))
    .map(i => ({ ...i, subjectId: "vocabulary", category: `Vocabulary • ${i.source || i.lesson_unit}` }));
}

// Questions of the question bank that are loaded now (empty until FEATURES.questionBank is on)
function getBankQuestions(ids = getUnitSubjects().map(s => s.id)) {
  return FEATURES.questionBank ? cloud.bank.questions(ids) : [];
}

function getUnitPool() {
  const ids = getUnitSubjects().map(s => s.id);
  return [...ALL_SAMPLE_QUESTIONS.filter(q => ids.includes(q.subjectId)), ...getPastQuestions(), ...getBankQuestions(ids)];
}

// The number shown on the home screen: what is in the app plus everything in the question bank
function unitQuestionTotal() {
  const ids = getUnitSubjects().map(s => s.id);
  const local = ALL_SAMPLE_QUESTIONS.filter(q => ids.includes(q.subjectId)).length + getPastQuestions().length;
  return local + (FEATURES.questionBank ? cloud.bank.totals(ids).total : 0);
}

function refreshQuestionCounts() {
  const text = toBnNum(unitQuestionTotal());
  document.querySelectorAll("#exam-question-count").forEach(el => { el.textContent = text; });
}

// ==============================================================================
// EXAM ENGINE LOGIC
// ==============================================================================
function hasSubjectContent(subjectId) {
  return subjectId === "vocabulary" || ALL_SAMPLE_QUESTIONS.some(q => q.subjectId === subjectId) ||
    (FEATURES.questionBank && cloud.bank.totals([subjectId]).total > 0);
}

// Topic-wise practice. The branch of a topic (grammar / literature) comes from the source site;
// the smaller groups below are ours, matched by the topic's name. A topic no rule knows stays visible as "অন্যান্য".
const BANGLA_GRAMMAR_GROUPS = [
  ["শব্দার্থ", /প্রতিশব্দ|সমার্থক|বিপরীত|বাগধারা|অর্থ|এক কথায়|প্রবাদ|পারিভাষিক/],
  ["বানান ও পরিভাষা", /বানান|পরিভাষা|অপপ্রয়োগ/],
  ["সন্ধি", /সন্ধি/],
  ["সমাস", /সমাস|তৎপুরুষ|দ্বন্দ্ব|কর্মধারয়|বহুব্রীহি|দ্বিগু|অব্যয়ীভাব/],
  ["ধ্বনি ও বর্ণ", /ধ্বনি|বর্ণ|ণত্ব|ণ-ত্ব|স্বরসঙ্গতি/],
  ["শব্দ গঠন", /উপসর্গ|প্রত্যয়|দ্বিরুক্তি|শব্দ/],
  ["বাক্য", /বাক্য/],
  ["পদ ও কাল", /বিশেষ্য|বিশেষণ|সর্বনাম|ক্রিয়া|অব্যয়|কাল|পদ/]
];
const BANGLA_LITERATURE_GROUPS = [
  ["প্রাচীন যুগ", /চর্যাপদ|প্রাচীন যুগ/],
  ["লোকসাহিত্য", /গীতিকা|বাউল|লালন|লোক/],
  ["মধ্যযুগ", /মধ্যযুগ|অন্ধকার|শ্রীকৃষ্ণকীর্তন|মঙ্গল|প্রণয়|পুঁথি|আলাওল|সৈয়দ সুলতান|জীবনী সাহিত্য|বৈষ্ণব|পদাবলী/],
  ["বিবিধ", /উপাধি|গ্রন্থ|বাজেয়াপ্ত|একাডেমি|পত্রিকা/],
  ["আধুনিক যুগ", /./]
];
// English follows the headings of the BCS preliminary syllabus; Preposition has a chapter of its own.
// [branch, chapter, pattern of the topic's name]; the first match wins.
const ENGLISH_CHAPTERS = [
  ["Literature", "", /\(\d{4}\s*[-–]\s*\d{0,4}\)|literature|literary|poet|poem|novel|drama|period|\bage\b|figure of speech|shakespeare|T\. ?S\.? Eliot|elegy|epic|sonnet|paradox|metaphor|limerick|quotation|mariner|tragedy|comedy|writers|ballad|eulogy|digression|rainbow/i],
  ["Grammar", "Preposition", /preposition|since and for/i],
  ["Grammar", "Corrections", /correction|agreement|pin ?point|right form|parallelism/i],
  ["Vocabulary", "Idioms & Phrases", /idiom|^phrase$|meanings? of phrase|proverb|foreign phrase|expression/i],
  ["Vocabulary", "Words", /definition of words|synonym|antonym|spelling|meaning|substitution|analog|vocabulary|prefix|suffix|translation/i],
  ["Grammar", "Clauses", /clause/i],
  ["Grammar", "Sentences & Transformations", /sentence|voice|narration|(?<!parts? of )speech|degree|comparative|superlative|conditional|question|transformation|complex|compound|subjunctive|inversion|punctuation/i],
  ["Grammar", "Parts of Speech", /noun|determiner|article|gender|number|verb|gerund|participle|infinitive|modal|causative|tense|adjective|adverb|conjunction|connector|parts? of speech|modifier/i]
];
const SUBJECT_TAGS = ["english", "বাংলা"];  // the source's tag for the whole subject, not a topic
// Maths has five parts. Series and probability are picked out by name, the rest by the source site's branch.
const MATH_PARTS = [
  ["ধারা ও সম্ভাবনা", /ধারা(?!ণ)|সম্ভাব্যতা|সম্ভাবনা|বিন্যাস|সমাবেশ|Sequence|Progression/],
  ["পাটিগণিত", /পাটিগণিত|নল ও|খুঁটি|সময় ও কাজ|সরলীকরণ|গ\.সা|ল\.সা|ভাজ্য|ভাগশেষ|জোড়|বিজোড়|পঞ্জিকা|ঘড়ি|গণনা পদ্ধতি|উপাত্ত/],
  ["বীজগণিত", /বীজগণিত|পরমমান|উৎপাদক|ফাংশন|উপসেট|সমীকরণ/],
  ["জ্যামিতি ও পরিমিতি", /জ্যামিতি|পরিমিতি|ত্রিকোণমিতি|ত্রিভুজ|ক্ষেত্রফল|বৃত্ত|কোণ|রম্বস|পিথাগোরাস|ঢাল|ব্যাস/]
];

// General science follows the three parts of the BCS syllabus, First match wins.
const SCIENCE_PARTS = [
  ["আধুনিক বিজ্ঞান", /ওজোন|পরিবেশ|বাস্তুসংস্থান|বায়ুমণ্ডল|আর্দ্রতা|বায়ুর চাপ|জোয়ার|মহাসাগর|সুনামি|ভূমিকম্প|পৃথিবীর গঠন|খনিজ \(|মাটি|দ্রাঘিমা|বিষুব|মকরক্রান্তি|আহ্নিক|শক্তির উৎস|সবুজ বিপ্লব/],
  ["আধুনিক বিজ্ঞান", /গ্রহ \(|ছায়াপথ|জ্যোতি|ধূমকেতু|বিশ্বতত্ত্ব|সূর্যগ্রহণ|সৌরজগৎ|কৃত্রিম উপগ্রহ|মহাজাগতিক/],
  ["আধুনিক বিজ্ঞান", /তেজ|নিউক্লিয়|পারমাণবিক বোমা|মৌলিক কণিকা|হিগস|কোয়ান্টাম|রঞ্জন রশ্মি|চৌম্বক বর্ণালী/],
  ["আধুনিক বিজ্ঞান", /অর্ধপরিবাহী|ট্রানজিস্টর|টেলিফোন|টেলিভিশন|রাডার|ক্যামেরা|অ্যাডাপ্টার|রেফ্রিজারেটর|ব্যাটারি|জৈবপ্রযুক্তি|ক্লোনিং|টেস্ট টিউব|Polymerase|যন্ত্রের ব্যবহার|বিজ্ঞানী|বিজ্ঞানের|বিজ্ঞানের বিকাশ|ভৌত বিজ্ঞানের|সিলিকন/],
  ["জীববিজ্ঞান", /উদ্ভিদ|সালোকসংশ্লেষণ|প্রস্বেদন|প্লাস্টিড/],
  ["জীববিজ্ঞান", /রোগ|বহুমূত্র|অ্যান্টিবায়োটিক|জীবাণু|চোখের ত্রুটি|পুরুষত্বহীনতা|চিকিৎসা|স্বাস্থ্য|রক্তচাপ/],
  ["জীববিজ্ঞান", /আমিষ|ভিটামিন|শর্করা|স্নেহ|খাদ্য সংরক্ষণ|সুষম|পুষ্টি ও পরিপাক|খনিজ লবণ|খাদ্যে উপস্থিত/],
  ["জীববিজ্ঞান", /DNA|কোষ বিভাজন|ক্রোমোজোম|বংশগতি|বিবর্তন|মাইটোকন্ড্রিয়া|রাইবোসোম|ভাইরাস|ব্যাকটেরিয়া|অণুজীব|নামকরণ|ফলিত জীব/],
  ["জীববিজ্ঞান", /গ্রন্থি|অস্থি|টিস্যু|রক্ত|হৃদ|পাকস্থলী|যকৃত|মস্তিষ্ক|নিউরন|স্নায়ু|সুষুম্না|শ্বসন|রেচন/],
  ["জীববিজ্ঞান", /প্রাণি|প্রাণী|কীটপতঙ্গ|সরীসৃপ|স্তন্যপায়ী/],
  ["ভৌত বিজ্ঞান", /আলোর|দর্পণ|দৃশ্যমান|দৃষ্টি|প্রতিফলন|রঙধনু|বর্ণ \(|শব্দ|প্রতিধ্বনি|শ্রাব্য|তরঙ্গ \(/],
  ["ভৌত বিজ্ঞান", /তড়িৎ|চুম্বক|চৌম্বক|ওহম|রোধ \(|ট্রান্সফরমার|ডায়নামো|সার্কিট|বৈদ্যুতিক/],
  ["ভৌত বিজ্ঞান", /অভিকর্ষ|আর্কিমিডিস|ঘনত্ব|চাপ|তাপ|গলনাঙ্ক|স্ফুটনাঙ্ক|বাষ্পীভবন|প্রসারণ|পদার্থের অবস্থা|পৃষ্ঠটান|স্থিতি|ভর ও ওজন|রাশি পরিমাপ|সরল যন্ত্র|শক্তির রূপান্তর|পেট্রোল ইঞ্জিন/],
  ["ভৌত বিজ্ঞান", /pH|অক্সিজেন|অণু ও সংকেত|অ্যাসিড|আইসোটো|কার্বন|ক্ষার|নাইট্রোজেন|নাইট্রিক|নিষ্ক্রিয়|পরমাণুর গঠন|পারমাণবিক সংখ্যা|ভরসংখ্যা|পানির খরতা|পারদ|দস্তা|লোহা|সোডিয়াম|লবণ|মৌল|জারণ|জৈব যৌগ|রাসায়নিক|রসায়ন|সংকর|সাবান|কীটনাশক|সিরামিক|নির্মাণ/]
].map(([branch, pattern]) => [branch, new RegExp(pattern.source.normalize())]);

// Rows of cloud.bank.topics() -> a tree: [{ name, total, keys, children }]
function topicTree(rows, subjectId) {
  const english = /^english_/.test(subjectId), math = /math/.test(subjectId), science = subjectId === "general_science";
  const root = [];
  const add = (list, name, row) => {
    let node = list.find(n => n.name === name);
    if (!node) list.push(node = { name, total: 0, keys: [], children: [] });
    node.total += row.total;
    node.keys.push(row.topic_key);
    return node;
  };
  rows.forEach(row => {
    if (SUBJECT_TAGS.includes(row.topic_key)) return;
    if (!row.topic_key) return add(root, "অন্যান্য", row);
    let branch, group = "";
    if (math) {
      const text = [...(row.path || []).slice(1), row.name].join(" ");
      branch = (MATH_PARTS.find(([, pattern]) => pattern.test(text)) || ["অন্যান্য"])[0];
    } else if (science) {
      const part = SCIENCE_PARTS.find(([, pattern]) => pattern.test(row.name.normalize()));
      branch = part ? part[0] : "অন্যান্য";
    } else if (english) {
      [branch, group] = ENGLISH_CHAPTERS.find(([, , pattern]) => pattern.test(row.name)) || ["Grammar", "অন্যান্য"];
    } else {
      const parent = row.path[1] || "";
      // only Bangla is split in two; other subjects list their topics straight away
      branch = /ব্যাকরণ|ভাষা/.test(parent) ? "ব্যাকরণ" : /সাহিত্য/.test(parent) ? "সাহিত্য" : "";
      if (!branch) return add(root, /bangla/.test(subjectId) ? "অন্যান্য" : row.name, row);
      const rules = branch === "ব্যাকরণ" ? BANGLA_GRAMMAR_GROUPS : branch === "সাহিত্য" ? BANGLA_LITERATURE_GROUPS : null;
      if (rules) group = (rules.find(([, pattern]) => pattern.test(row.name)) || ["অন্যান্য"])[0];
    }
    const top = add(root, branch, row);
    if (english && group) top.chapters = true;  // its chapters are a page of their own before the parts
    add(group ? add(top.children, group, row).children : top.children, row.name, row);
  });
  const order = ["ভৌত বিজ্ঞান", "জীববিজ্ঞান", "আধুনিক বিজ্ঞান", "পাটিগণিত", "বীজগণিত", "জ্যামিতি ও পরিমিতি", "ধারা ও সম্ভাবনা", "ব্যাকরণ", "সাহিত্য", "Grammar", "Vocabulary", "Literature", "Parts of Speech", "Preposition", "Clauses", "Corrections", "Sentences & Transformations", "Words", "Idioms & Phrases", "প্রাচীন যুগ", "মধ্যযুগ", "আধুনিক যুগ", "লোকসাহিত্য"];
  const rank = (name) => (name === "অন্যান্য" ? 99 : order.includes(name) ? order.indexOf(name) : 50);
  const sort = (list) => list.sort((a, b) => rank(a.name) - rank(b.name) || b.total - a.total).forEach(n => sort(n.children));
  sort(root);
  // a level with a single choice is skipped
  let top = root;
  while (top.length === 1 && top[0].children.length) top = top[0].children;
  return top;
}

// The topic chooser is a page of its own: /topics/<subject>[/<branch>[/<group>]]
const topicPages = {};  // "<track>:<subject>" -> { name, tree }
const topicKey = (subjectId) => `${access.getTrack()}:${subjectId}`;
const subjectIdsOf = (subjectId) => [subjectId, { bangla_1: "bangla_2", english_1: "english_2" }[subjectId]].filter(Boolean);

function openTopicPage(subjectId, subjectName, tree) {
  topicPages[topicKey(subjectId)] = { name: subjectName, tree };
  sessionStorage.setItem(`conceptmcq_topic_name_${subjectId}`, subjectName);
  navigateTo(`/topics/${subjectId}`);
}

// Returns true when the path is a topic page
function renderTopicRoute(path) {
  const match = /^\/topics\/([a-z0-9_]+)((?:\/\d+)*)$/.exec(path);
  if (!match) return false;
  let view = document.getElementById("topics-view");
  if (!view) {
    view = document.createElement("div");
    view.id = "topics-view";
    view.className = "hidden";
    document.querySelector("main").appendChild(view);
  }
  const [, subjectId, rest] = match;
  const page = topicPages[topicKey(subjectId)];
  if (page) {
    drawTopicPage(view, subjectId, page, rest.split("/").filter(Boolean).map(Number));
    return true;
  }
  // opened by address or reloaded: fetch the topics again
  view.innerHTML = '<p class="qb-empty">লোড হচ্ছে…</p>';
  view.onclick = null;
  cloud.bank.loadCounts()
    .then(() => cloud.bank.topics(subjectIdsOf(subjectId)))
    .then((rows) => {
      if (!rows.length) return navigateTo("/");
      const name = sessionStorage.getItem(`conceptmcq_topic_name_${subjectId}`) || "বিষয়ভিত্তিক অনুশীলন";
      topicPages[topicKey(subjectId)] = { name, tree: topicTree(rows, subjectId) };
      if (location.pathname === BASE_PATH + path) renderTopicRoute(path);
    })
    .catch(() => navigateTo("/"));
  return true;
}

function drawTopicPage(view, subjectId, page, steps) {
  const escape = (s) => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const trail = [];  // the nodes opened so far
  let list = page.tree;
  for (const step of steps) {
    const node = list[step];
    if (!node) break;
    trail.push(node);
    list = node.children;
  }
  const node = trail[trail.length - 1];
  if (!/math/.test(subjectId)) {
    const branched = page.tree.some(n => n.children.length);
    if (!branched) return drawSubjectParts(view, subjectId, page, ALL_BRANCH, steps[1]);
    const chaptered = page.tree[steps[0]]?.chapters;
    if (chaptered && steps.length > 1) return drawSubjectParts(view, subjectId, page, steps[0], steps[2], steps[1]);
    if (steps.length && !chaptered) return drawSubjectParts(view, subjectId, page, steps[0], steps[1]);
  }
  const route = (depth) => ["/topics", subjectId, ...steps.slice(0, depth)].join("/");
  const total = node ? node.total : cloud.bank.totals([subjectId]).total;

  const row = (attr, title, count) =>
    `<button type="button" class="qb-set" ${attr}><span><strong>${escape(title)}</strong></span><em>${toBnNum(count)}টি প্রশ্ন ›</em></button>`;

  view.innerHTML = `
    <button type="button" class="vuc-back" data-route="${trail.length ? route(trail.length - 1) : "/"}">← ${trail.length ? "পেছনে" : "হোম"}</button>
    <h1 class="qb-title">${escape(node ? node.name : page.name)}
      <small>${escape(node ? [page.name, ...trail.slice(0, -1).map(n => n.name)].join(" › ") : "কোন অংশ অনুশীলন করবেন?")}</small></h1>
    <div class="qb-list">
      ${row("data-all", "সব প্রশ্ন", total)}
      ${list.map((n, i) => row(`data-node="${i}"`, n.name, n.total)).join("")}
    </div>`;

  async function run(keys, label) {
    let picked = null;
    if (keys) {
      showToast("প্রশ্ন আনা হচ্ছে...", "info");
      picked = await cloud.bank.topicSample(subjectIdsOf(subjectId), keys, 30);
      if (!picked.length) return showToast("এই টপিকের প্রশ্ন আনা যায়নি", "info");
    }
    showPage("dashboard-view");  // the exam screen takes this page's place; leaving it returns here
    if (!picked) return startSubjectExam(subjectId, page.name, true);
    currentQuestions = picked;
    document.getElementById("exam-category-badge").textContent = `${page.name} • ${label}`;
    currentExamMode = "subject";
    startExamSession(15 * 60);
  }

  view.onclick = (e) => {
    if (e.target.closest("[data-all]")) return /math/.test(subjectId) ? run(node?.keys, node?.name) : navigateTo(node ? `${route(trail.length)}/${ALL_BRANCH}` : `/topics/${subjectId}/${ALL_BRANCH}`);
    const picked = e.target.closest("[data-node]");
    if (!picked) return;
    const index = Number(picked.dataset.node);
    const next = list[index];
    if (!next.children.length && /math/.test(subjectId)) return run(next.keys, next.name);
    navigateTo(`${route(trail.length)}/${index}`);
  };
}

// A branch is cut into parts of 50. Each part can be read, taken as an exam, or practised for its mistakes.
const PART_SIZE = 50;
const partName = (i) => toBnNum(String(i + 1).padStart(2, "0"));
const partIndex = {};  // "<track>:<subject>" -> [{ id, topics }]
let partMode = "read";  // which button of a part card opened the page: read | mistakes

const readIds = (key) => new Set(JSON.parse(localStorage.getItem(key) || "[]"));
const writeIds = (key, set) => localStorage.setItem(key, JSON.stringify([...set]));

// Every answer marks the question as seen; a wrong one stays in the part's mistakes until answered right
function markPartAnswer(id, right) {
  const seen = readIds("conceptmcq_part_seen"), wrong = readIds("conceptmcq_part_wrong");
  seen.add(id);
  wrong[right ? "delete" : "add"](id);
  writeIds("conceptmcq_part_seen", seen);
  writeIds("conceptmcq_part_wrong", wrong);
}

const ALL_BRANCH = 99;  // the route step for a whole subject

// The parts of a subject, or of one of its branches
async function drawSubjectParts(view, subjectId, page, branchStep, partStep, chapterStep) {
  const top = page.tree[branchStep];  // undefined: the whole subject
  const chapter = top?.children[chapterStep];  // undefined: the whole branch
  const branch = chapterStep === undefined || !chapter ? top : chapter;
  const branched = page.tree.some(n => n.children.length);
  const name = branch ? branch.name : page.name;
  const path = location.pathname;
  const own = chapterStep === undefined ? `${branchStep}` : `${branchStep}/${chapterStep}`;
  const back = chapterStep !== undefined ? `/topics/${subjectId}/${branchStep}` : branched ? `/topics/${subjectId}` : "/";
  const list = branched ? `/topics/${subjectId}/${own}` : `/topics/${subjectId}`;
  const header = `<button type="button" class="vuc-back" data-route="${back}">← ${back === "/" ? "হোম" : "পেছনে"}</button><h1 class="qb-title">${name}</h1>`;

  view.onclick = null;
  const key = topicKey(subjectId);
  if (!partIndex[key]) {
    view.innerHTML = header + '<p class="qb-empty">লোড হচ্ছে…</p>';
    const rows = await cloud.bank.index(subjectIdsOf(subjectId));
    if (location.pathname !== path) return;
    if (!rows.length) return void (view.innerHTML = header + PARTS_FAILED);
    partIndex[key] = rows;
  }
  const keys = branch && new Set(branch.keys);
  const ids = partIndex[key].filter(q => !keys || (q.topics.length ? q.topics.some(t => keys.has(t)) : keys.has(""))).map(q => q.id);
  drawParts(view, {
    ids, partStep, name,
    load: (part) => cloud.bank.byIds(subjectIdsOf(subjectId), part),
    sub: chapter ? `${page.name} › ${top.name}` : branch && branched ? page.name : "বিষয়ভিত্তিক অনুশীলন",
    back,
    listRoute: list,
    partRoute: (i) => `/topics/${subjectId}/${branch ? own : ALL_BRANCH}/${i}`
  });
}

const PARTS_FAILED = '<p class="qb-empty">প্রশ্ন আনা যায়নি। ইন্টারনেট দেখে আবার চেষ্টা করুন।</p>';

// Part cards, or one part's reading page (subject practice only; the question bank has its own pages)
// set: { ids, partStep, name, sub, back, listRoute, partRoute(i), load(ids) }
async function drawParts(view, set) {
  const { ids, partStep, name } = set;
  const path = location.pathname;
  const header = (title, sub, back) => `
    <button type="button" class="vuc-back" data-route="${back}">← ${back === "/" ? "হোম" : "পেছনে"}</button>
    <h1 class="qb-title">${title}<small>${sub}</small></h1>`;
  const count = Math.ceil(ids.length / PART_SIZE);
  const seen = readIds("conceptmcq_part_seen"), wrong = readIds("conceptmcq_part_wrong");

  if (partStep === undefined || partStep >= count) {
    view.innerHTML = header(name, set.sub, set.back) + Array.from({ length: count }, (_, i) => {
      const part = ids.slice(i * PART_SIZE, (i + 1) * PART_SIZE);
      const done = part.filter(id => seen.has(`qb_${id}`)).length, bad = part.filter(id => wrong.has(`qb_${id}`)).length;  // answers are kept under the app id
      const button = (go, mark, label) => `<button type="button" class="pt-${go}" data-part="${i}" data-go="${go}">${icon(mark, 18)}<span>${label}</span></button>`;
      return `<div class="pt-card">
        <div class="pt-head"><strong>পর্ব ${partName(i)}</strong><span>প্রশ্ন ${toBnNum(i * PART_SIZE + 1)}–${toBnNum(i * PART_SIZE + part.length)} • ${toBnNum(done)}টি শেষ</span></div>
        <div class="pt-actions">${button("read", "book-open", "পাঠ")}${button("exam", "timer", "যাচাই")}${button("mistakes", "rotate-ccw", `শুধরাই ${toBnNum(bad)}`)}</div>
      </div>`;
    }).join("");
    view.onclick = (e) => {
      const picked = e.target.closest("[data-part]");
      if (!picked) return;
      const index = Number(picked.dataset.part);
      if (picked.dataset.go === "exam") {
        const part = ids.slice(index * PART_SIZE, (index + 1) * PART_SIZE);
        return openPartExam(view, `${name} • পর্ব ${partName(index)}`, part, set.load);
      }
      partMode = picked.dataset.go;
      navigateTo(set.partRoute(index));
    };
    return;
  }

  const partIds = ids.slice(partStep * PART_SIZE, (partStep + 1) * PART_SIZE);
  const title = `পর্ব ${partName(partStep)}`, sub = `${set.sub} › ${name}`;
  view.onclick = null;
  view.innerHTML = header(title, sub, set.listRoute) + '<p class="qb-empty">লোড হচ্ছে…</p>';
  const questions = groupByPassage(await set.load(partIds));
  if (location.pathname !== path) return;
  if (!questions.length) return void (view.innerHTML = header(title, sub, set.listRoute) + PARTS_FAILED);

  const mode = partMode === "mistakes" ? "mistakes" : "read";
  const wrongNow = readIds("conceptmcq_part_wrong");
  const list = mode === "mistakes" ? questions.filter(q => wrongNow.has(q.id)) : questions;
  const explained = new Set();
  const labels = ["ক", "খ", "গ", "ঘ", "ঙ"];

  // Reading page: the right answer is already marked, nothing has to be tapped
  const card = (q) => `<article class="pt-q" data-id="${q.id}">
      <div class="pt-text"><b>${toBnNum(list.indexOf(q) + 1)}</b><div>${q.question}</div></div>
      <div class="pt-opts">${q.options.map((text, i) =>
        `<span class="${i === q.correctIndex ? "right" : ""}"><i>${i === q.correctIndex ? "✓" : `${labels[i]})`}</i><span>${text}</span></span>`).join("")}</div>
      <button type="button" class="pt-more" data-explain="${q.id}">${explained.has(q.id) ? "ব্যাখ্যা গুটিয়ে নিন" : "কেন? ব্যাখ্যা পড়ুন"}</button>
      ${explained.has(q.id) ? `<div class="pt-explain">${q.doubtful ? "<p><em>উত্তর যাচাই করা হচ্ছে</em></p>" : ""}${q.explanation}</div>` : ""}
    </article>`;

  // a question counts as done once it has been on the screen
  const watcher = new IntersectionObserver((entries) => {
    const seenNow = readIds("conceptmcq_part_seen");
    entries.filter(x => x.isIntersecting).forEach(x => { seenNow.add(x.target.dataset.id); watcher.unobserve(x.target); });
    writeIds("conceptmcq_part_seen", seenNow);
  }, { threshold: 0.6 });

  function draw() {
    watcher.disconnect();
    view.innerHTML = header(mode === "mistakes" ? `${title} • শুধরাই` : title, `${sub} • ${toBnNum(list.length)}টি প্রশ্ন`, set.listRoute) +
      `<div class="pt-page">${list.length ? list.map((q, i) => passageCard(list, i) + card(q)).join("") : '<p class="qb-empty">চমৎকার! এই পর্বে শুধরানোর কিছু নেই।</p>'}</div>`;
    view.querySelectorAll(".pt-q").forEach(el => watcher.observe(el));
    renderMath();
  }

  view.onclick = (e) => {
    const more = e.target.closest("[data-explain]");
    if (!more) return;
    explained[explained.has(more.dataset.explain) ? "delete" : "add"](more.dataset.explain);
    draw();
  };
  draw();
}

// The exam of a part is set up in a sheet that rises over the part list
function openPartExam(view, label, partIds, load) {
  const wrong = readIds("conceptmcq_part_wrong");
  const pools = { all: partIds, wrong: partIds.filter(id => wrong.has(`qb_${id}`)) };
  let pool = "all", count = Math.min(20, partIds.length), minutes = 0, ownTime = false;
  const sheet = document.createElement("div");
  sheet.className = "pt-veil";
  view.querySelector(".pt-veil")?.remove();
  view.appendChild(sheet);

  function draw() {
    const size = pools[pool].length;
    count = Math.max(1, Math.min(count, size));
    if (!ownTime) minutes = Math.max(1, Math.round(count * 0.6));  // 36 seconds a question until the user sets a time
    const chips = [...[10, 20, 30].filter(n => n < size), size];
    sheet.innerHTML = `<div class="pt-sheet" role="dialog" aria-label="${label} যাচাই">
      <i class="pt-grab"></i>
      <h2>${label}</h2>
      <div class="pt-seg">
        <button type="button" class="${pool === "all" ? "on" : ""}" data-pool="all">সব ${toBnNum(pools.all.length)}</button>
        <button type="button" class="${pool === "wrong" ? "on" : ""}" data-pool="wrong" ${pools.wrong.length ? "" : "disabled"}>ভুল ${toBnNum(pools.wrong.length)}</button>
      </div>
      <p>প্রশ্ন</p>
      <div class="pt-chips">${chips.map(n => `<button type="button" class="${n === count ? "on" : ""}" data-count="${n}">${toBnNum(n)}</button>`).join("")}</div>
      <p>সময়</p>
      <div class="pt-step"><button type="button" data-time="-1" aria-label="এক মিনিট কমান">−</button><strong>${toBnNum(minutes)} মিনিট</strong><button type="button" data-time="1" aria-label="এক মিনিট বাড়ান">+</button></div>
      <button type="button" class="pt-start">শুরু করুন</button>
    </div>`;
  }

  sheet.onclick = async (e) => {
    e.stopPropagation();
    if (e.target === sheet) return sheet.remove();
    const button = e.target.closest("button");
    if (!button) return;
    if (button.dataset.pool) { pool = button.dataset.pool; count = Math.min(20, pools[pool].length); }
    else if (button.dataset.count) count = Number(button.dataset.count);
    else if (button.dataset.time) { ownTime = true; minutes = Math.max(1, Math.min(180, minutes + Number(button.dataset.time))); }
    else {
      button.disabled = true;
      const chosen = [...pools[pool]].sort(() => Math.random() - 0.5).slice(0, count);
      const questions = await load(chosen);
      if (!sheet.isConnected) return;  // the user left while the questions were loading
      if (!questions.length) { button.disabled = false; return showToast("প্রশ্ন আনা যায়নি", "info"); }
      sheet.remove();
      showPage("dashboard-view");  // leaving the exam comes back to the parts
      currentQuestions = groupByPassage(questions);
      document.getElementById("exam-category-badge").textContent = label;
      currentExamMode = "subject";
      return startExamSession(minutes * 60);
    }
    draw();
  };
  draw();
}

async function startSubjectExam(subjectId, subjectName, everything) {
  const ids = [subjectId, { bangla_1: "bangla_2", english_1: "english_2" }[subjectId]].filter(Boolean);
  if (!everything && FEATURES.questionBank && cloud.bank.totals(ids).total) {
    showToast("টপিক আনা হচ্ছে...", "info");
    const tree = topicTree(await cloud.bank.topics(ids), subjectId);
    // with bank questions every subject is studied in parts; math keeps its topic list
    if (/math/.test(subjectId) ? tree.some(n => n.name !== "অন্যান্য") : tree.length) return openTopicPage(subjectId, subjectName, tree);
  }
  let filtered = ALL_SAMPLE_QUESTIONS.filter(q => ids.includes(q.subjectId));
  if (FEATURES.questionBank) {
    showToast("প্রশ্ন আনা হচ্ছে...", "info");
    await cloud.bank.sample(ids, 40);
    filtered = [...filtered, ...getBankQuestions(ids).sort(() => Math.random() - 0.5).slice(0, 30)];
  }
  if (filtered.length === 0) {
    if (FEATURES.accounts && cloud.bank.totals(ids).locked > 0) {
      showToast("এই বিষয়ের প্রশ্ন Premium এ আছে", "info");
      navigateTo("/packages");
    }
    return;
  }
  currentQuestions = filtered;
  document.getElementById("exam-category-badge").textContent = subjectName || "কনসেপ্ট অনুশীলন";
  currentExamMode = "subject";
  startExamSession(15 * 60);
}

// Rules of the running exam; callers that pass none get instant answers and negative marking
let examRules = { instant: true, negative: true, seconds: 15 * 60, review: false };

function startExamSession(durationSeconds = 15 * 60, rules = {}) {
  examRules = { instant: true, negative: true, ...rules, seconds: durationSeconds, review: false };
  finishExamBtn.textContent = "পরীক্ষা জমা দিন";
  document.getElementById("profile-view").classList.add("hidden");
  dashboardView.classList.add("hidden");
  resultView.classList.add("hidden");
  examView.classList.remove("hidden");

  currentQIndex = 0;
  userAnswers = {};
  isBlurModeActive = false;
  isEliminationModeActive = false;
  toggleBlurBtn.classList.remove("active");
  toggleStrikeBtn.classList.remove("active");
  toggleBlurBtn.setAttribute("aria-pressed", "false");
  toggleStrikeBtn.setAttribute("aria-pressed", "false");
  examView.classList.remove("palette-open");

  startTimer(durationSeconds);
  renderExam();
  window.scrollTo(0, 0);
}

// Answered, left and time remaining, shown before leaving or submitting
function getExamStats() {
  const done = currentQuestions.filter((_, i) => userAnswers[i]?.selectedIndex !== undefined).length;
  return [
    [toBnNum(done), "উত্তর দেওয়া"],
    [toBnNum(currentQuestions.length - done), "বাকি"],
    examRules.seconds ? [timerText.textContent, "সময় আছে"] : ["∞", "সময় ছাড়া"]
  ];
}

function startTimer(duration = 15 * 60) {
  clearInterval(examTimer);
  secondsRemaining = duration;
  if (!duration) {
    timerText.textContent = "সময় ছাড়া";
    examTimerDisplay.classList.remove("warning-pacing");
    return;
  }
  updateTimerDisplay();

  examTimer = setInterval(() => {
    secondsRemaining--;
    updateTimerDisplay();
    if (secondsRemaining <= 0) {
      clearInterval(examTimer);
      showToast("সময় শেষ! পরীক্ষার ফলাফল তৈরি হচ্ছে...", "warning");
      submitExam();
    }
  }, 1000);
}

function updateTimerDisplay() {
  const mins = Math.floor(secondsRemaining / 60);
  const secs = secondsRemaining % 60;
  timerText.textContent = toBnNum(`${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`);

  if (secondsRemaining < 120) {
    examTimerDisplay.classList.add("warning-pacing");
  } else {
    examTimerDisplay.classList.remove("warning-pacing");
  }
}

// All questions are listed on one scrolling page
const OPTION_LETTERS = ["ক", "খ", "গ", "ঘ", "ঙ"];

// Questions on the same passage stand together, where the first of them stood
function groupByPassage(list) {
  const first = new Map();
  list.forEach((q, i) => { if (q.passage && !first.has(q.passage)) first.set(q.passage, i); });
  return list.map((q, i) => [q.passage ? first.get(q.passage) : i, i, q]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(x => x[2]);
}

// The passage card, printed once above the first question of its group
function passageCard(list, i) {
  const text = list[i].passage;
  if (!text || (i && list[i - 1].passage === text)) return "";
  let last = i;
  while (list[last + 1]?.passage === text) last++;
  return `<div class="q-passage"><b>অনুচ্ছেদ · প্রশ্ন ${toBnNum(i + 1)}${last > i ? `–${toBnNum(last + 1)}` : ""}</b><div>${text}</div></div>`;
}

function renderExam() {
  const bookmarks = getBookmarks();
  examQuestionList.classList.toggle("blurred", isBlurModeActive);
  examQuestionList.innerHTML = currentQuestions.map((q, i) => passageCard(currentQuestions, i) + `
    <article class="qcard" data-q="${i}">
      <div class="qcard-head">
        <span class="qcard-num">${toBnNum(i + 1)}।</span>
        <div class="qcard-question">
          <small>${q.category || ""}</small>
          <p>${q.question}</p>
        </div>
        <button type="button" class="qcard-bookmark" aria-label="বুকমার্ক" aria-pressed="${bookmarks.some(b => b.id === q.id)}">${icon("bookmark", 18)}</button>
      </div>
      <div class="qopts">
        ${q.options.map((text, j) => `
          <button type="button" class="qopt" data-opt="${j}">
            <span class="qopt-key">${OPTION_LETTERS[j]}</span>
            <span class="qopt-text">${text}</span>
            <span class="qopt-mark"></span>
          </button>`).join("")}
      </div>
      <div class="qcard-extra hidden">
        <button type="button" class="qcard-toggle" aria-expanded="false">ব্যাখ্যা দেখুন</button>
        <div class="qcard-explanation hidden">
          <div>${q.explanation || ""}</div>
          ${q.twisted ? `<button type="button" class="qcard-toggle qcard-twist">ঘুরিয়ে আসলে কেমন হবে?</button>` : ""}
        </div>
      </div>
    </article>`).join("");

  updateExamProgress();
  renderMath();
}

function updateExamProgress() {
  const total = currentQuestions.length;
  const done = currentQuestions.filter((_, i) => userAnswers[i]?.selectedIndex !== undefined).length;
  examProgressBar.style.width = `${total ? (done / total) * 100 : 0}%`;
  questionProgressLabel.textContent = `${toBnNum(done)} / ${toBnNum(total)} উত্তর`;
  renderQuestionPalette();
}

function getQuestionCard(index) {
  return examQuestionList.querySelector(`.qcard[data-q="${index}"]`);
}

function scrollToQuestion(index) {
  const card = getQuestionCard(index);
  if (!card) return;
  currentQIndex = index;
  const barHeight = document.querySelector("#exam-view .exam-top-bar").offsetHeight;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: card.getBoundingClientRect().top + window.scrollY - barHeight - 20, behavior: calm ? "auto" : "smooth" });
  renderQuestionPalette();
}

function renderQuestionPalette() {
  const container = document.getElementById("question-palette-container");
  if (!container) return;
  const bookmarks = getBookmarks();

  container.innerHTML = currentQuestions.map((q, idx) => {
    let statusClass = "unanswered";
    if (idx === currentQIndex) statusClass = "current";
    else if (userAnswers[idx]?.selectedIndex !== undefined) statusClass = "answered";
    else if (bookmarks.some(b => b.id === q.id)) statusClass = "bookmarked";

    return `<button type="button" class="palette-chip ${statusClass}" data-q-idx="${idx}" title="প্রশ্ন ${toBnNum(idx + 1)} এ যান">${toBnNum(idx + 1)}</button>`;
  }).join("");

  container.querySelectorAll(".palette-chip").forEach(chip => {
    chip.addEventListener("click", (e) => {
      e.stopPropagation();
      examView.classList.remove("palette-open");
      scrollToQuestion(parseInt(chip.dataset.qIdx));
    });
  });
}

function selectOption(qIndex, optIndex) {
  const q = currentQuestions[qIndex];
  const card = getQuestionCard(qIndex);
  if (!q || !card || optIndex >= q.options.length) return;
  currentQIndex = qIndex;

  if (examRules.review) return;

  if (!examRules.instant) {
    // Exam mode: the pick can be changed or taken back until the paper is submitted
    const same = userAnswers[qIndex]?.selectedIndex === optIndex;
    if (same) delete userAnswers[qIndex];
    else userAnswers[qIndex] = { selectedIndex: optIndex };
    card.querySelectorAll(".qopt").forEach((item, idx) => {
      item.classList.remove("struck");
      item.classList.toggle("selected", !same && idx === optIndex);
    });
    updateExamProgress();
    return;
  }

  // The solution is revealed on the first pick, so the answer cannot be changed afterwards
  if (userAnswers[qIndex]?.selectedIndex !== undefined) return;
  userAnswers[qIndex] = { selectedIndex: optIndex };
  revealCard(card, q, optIndex);
  updateExamProgress();
}

function revealCard(card, q, picked) {
  card.classList.add("answered");
  card.querySelectorAll(".qopt").forEach((item, idx) => {
    item.classList.remove("struck", "selected");
    item.setAttribute("aria-disabled", "true");
    const right = idx === q.correctIndex;
    if (!right && idx !== picked) return;
    item.classList.add(right ? "correct" : "wrong");
    item.querySelector(".qopt-mark").innerHTML = `${icon(right ? "check" : "x", 18)}<span class="sr-only">${right ? "সঠিক" : "ভুল"}</span>`;
  });
  card.querySelector(".qcard-extra").classList.toggle("hidden", !q.explanation);
}

// The submitted paper again, with the right answers and explanations
function reviewExam() {
  examRules.review = true;
  resultView.classList.add("hidden");
  examView.classList.remove("hidden");
  isBlurModeActive = false;
  renderExam();
  currentQuestions.forEach((q, i) => revealCard(getQuestionCard(i), q, userAnswers[i]?.selectedIndex));
  timerText.textContent = "উত্তরপত্র";
  examTimerDisplay.classList.remove("warning-pacing");
  finishExamBtn.textContent = "ফলাফলে ফিরুন";
  window.scrollTo(0, 0);
}

function closeReview() {
  examView.classList.add("hidden");
  resultView.classList.remove("hidden");
  window.scrollTo(0, 0);
}

function getWrongQuestions() {
  return currentQuestions.filter((q, i) => {
    const picked = userAnswers[i]?.selectedIndex;
    return picked !== undefined && picked !== q.correctIndex;
  });
}

function showTwisted(card, q) {
  const box = card.querySelector(".qcard-explanation");
  box.querySelector(".qcard-twist").remove();
  box.insertAdjacentHTML("beforeend", `
    <div class="qcard-twisted">
      <p><strong>${q.twisted.question}</strong></p>
      <ul>${q.twisted.options.map((text, j) => `<li class="${j === q.twisted.correctIndex ? "correct" : ""}">${OPTION_LETTERS[j]}. ${text}</li>`).join("")}</ul>
      <div>${q.twisted.explanation}</div>
    </div>`);
  renderMath();
}

function onExamListClick(e) {
  const card = e.target.closest(".qcard");
  if (!card) return;
  const index = parseInt(card.dataset.q);
  const q = currentQuestions[index];
  currentQIndex = index;

  if (isBlurModeActive && !card.classList.contains("revealed")) {
    card.classList.add("revealed");
    return;
  }

  const option = e.target.closest(".qopt");
  if (option) {
    if (isEliminationModeActive && !card.classList.contains("answered")) {
      option.classList.toggle("struck");
    } else {
      selectOption(index, parseInt(option.dataset.opt));
    }
  } else if (e.target.closest(".qcard-bookmark")) {
    toggleBookmark(q);
  } else if (e.target.closest(".qcard-twist")) {
    showTwisted(card, q);
  } else {
    const toggle = e.target.closest(".qcard-toggle");
    if (!toggle) return;
    const open = card.querySelector(".qcard-explanation").classList.toggle("hidden") === false;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "ব্যাখ্যা লুকান" : "ব্যাখ্যা দেখুন";
    if (open) renderMath();
  }
}

// ==============================================================================
// 3-DAY SPACED REPETITION & BOOKMARKS STORAGE
// ==============================================================================
function getRevisionBank() {
  try {
    return JSON.parse(localStorage.getItem("conceptmcq_revision_bank") || "[]");
  } catch (e) {
    return [];
  }
}

function saveToRevisionBank(wrongQuestions) {
  const currentBank = getRevisionBank();
  const now = Date.now();
  const threeDaysLater = now + (3 * 24 * 60 * 60 * 1000);

  wrongQuestions.forEach(q => {
    const existingIdx = currentBank.findIndex(item => item.id === q.id);
    if (existingIdx > -1) {
      currentBank[existingIdx].reviewDate = threeDaysLater;
      currentBank[existingIdx].attemptCount = (currentBank[existingIdx].attemptCount || 1) + 1;
    } else {
      currentBank.push({
        ...q,
        addedDate: now,
        reviewDate: threeDaysLater,
        attemptCount: 1
      });
    }
  });

  localStorage.setItem("conceptmcq_revision_bank", JSON.stringify(currentBank));
  updateNotifBadge();
}

function getBookmarks() {
  try {
    return JSON.parse(localStorage.getItem("conceptmcq_bookmarks") || "[]");
  } catch (e) {
    return [];
  }
}

function toggleBookmark(question) {
  const bookmarks = getBookmarks();
  const idx = bookmarks.findIndex(b => b.id === question.id);
  let isAdded = false;

  if (idx > -1) {
    bookmarks.splice(idx, 1);
    isAdded = false;
    showToast("প্রশ্নটি বুকমার্ক থেকে সরানো হয়েছে", "info");
  } else {
    bookmarks.push(question);
    isAdded = true;
    showToast("প্রশ্নটি বুকমার্কে সংরক্ষিত হয়েছে", "success");
  }

  localStorage.setItem("conceptmcq_bookmarks", JSON.stringify(bookmarks));
  updateNotifBadge();
  const index = currentQuestions.findIndex(q => q.id === question.id);
  getQuestionCard(index)?.querySelector(".qcard-bookmark").setAttribute("aria-pressed", String(isAdded));

  renderQuestionPalette();
}

// ==============================================================================
// SUBMISSION & DIAGNOSTIC REPORT
// ==============================================================================
function submitExam() {
  clearInterval(examTimer);
  closeAppDialog();
  examView.classList.add("hidden");
  resultView.classList.remove("hidden");

  let correctCount = 0;
  let wrongCount = 0;
  let failedQuestions = [];

  recordExamHistory(currentQuestions, userAnswers, document.getElementById("exam-category-badge").textContent);

  currentQuestions.forEach((q, idx) => {
    const ans = userAnswers[idx];
    if (ans && ans.selectedIndex !== undefined) {
      if (q.bank) markPartAnswer(q.id, ans.selectedIndex === q.correctIndex);
      if (ans.selectedIndex === q.correctIndex) {
        correctCount++;
      } else {
        wrongCount++;
        failedQuestions.push(q);
      }
    }
  });

  // Save to 3-day revision bank if any wrong
  if (failedQuestions.length > 0) {
    saveToRevisionBank(failedQuestions);
  }

  const penalty = examRules.negative ? wrongCount * (window.negativeMark ? window.negativeMark() : 0.25) : 0;
  const netScore = Math.max(0, correctCount - penalty);

  document.getElementById("res-score").textContent = `${toBnNum(correctCount)} / ${toBnNum(currentQuestions.length)}`;
  document.getElementById("res-correct").textContent = `${toBnNum(correctCount)}টি`;
  document.getElementById("res-wrong").textContent = `${toBnNum(wrongCount)}টি`;
  document.getElementById("res-net").textContent = toBnNum(netScore.toFixed(2));

  const answeredCount = correctCount + wrongCount;
  const skipped = currentQuestions.length - answeredCount;
  const feedbackEl = document.getElementById("res-confidence-feedback");
  if (answeredCount === 0) {
    feedbackEl.textContent = "কোনো প্রশ্নের উত্তর দেওয়া হয়নি, তাই বিশ্লেষণ করার মতো কিছু নেই।";
  } else {
    const accuracy = Math.round((correctCount / answeredCount) * 100);
    feedbackEl.innerHTML = `
      উত্তর দিয়েছেন <strong>${toBnNum(answeredCount)}টি</strong>, বাদ রেখেছেন <strong>${toBnNum(skipped)}টি</strong>।
      উত্তর দেওয়া প্রশ্নে সঠিকতা <strong>${toBnNum(accuracy)}%</strong>।
      ${wrongCount > 0 ? `ভুল উত্তরের জন্য <strong>${toBnNum(penalty.toFixed(2))}</strong> নম্বর কাটা গেছে।` : "কোনো নেগেটিভ মার্কিং হয়নি।"}
    `;
  }
  document.querySelector(".spaced-repetition-alert")?.classList.toggle("hidden", wrongCount === 0);
  document.getElementById("retry-wrong-btn").classList.toggle("hidden", wrongCount === 0);
  window.scrollTo(0, 0);
}

// ==============================================================================
// NOTIFICATIONS (built from what is really in the app and on this device)
// ==============================================================================
const NOTIF_PREVIEW = 3;
let notifShowAll = false;

function getNotifRead() {
  try {
    return JSON.parse(localStorage.getItem("conceptmcq_notif_read") || "[]");
  } catch (e) {
    return [];
  }
}

function markNotifRead(ids) {
  const read = [...new Set([...getNotifRead(), ...ids])].slice(-50);
  localStorage.setItem("conceptmcq_notif_read", JSON.stringify(read));
}

function getNotifications() {
  if (window.jobNotifications && document.body.classList.contains("track-job")) return window.jobNotifications();
  const stream = TARGET_CONFIGS.admission.streams.find(s => s.id === currentStreamId);
  const bank = getRevisionBank();
  const due = bank.filter(item => item.reviewDate <= Date.now()).length;
  const marks = getBookmarks().length;
  const units = getVocabLessonUnits().length;

  return [
    { id: `test-${new Date().toDateString()}-${currentStreamId}`, icon: "timer", title: "আজকের মডেল টেস্ট",
      text: `${stream.title} · ${toBnNum(unitQuestionTotal())}টি প্রশ্ন · ১৫ মিনিট`,
      run: () => startLiveExamBtn.click() },
    { id: `mistake-${bank.length}-${due}`, icon: "rotate-ccw", title: due ? "রিভিশনের সময় হয়েছে" : "ভুল ব্যাংক",
      text: due ? `${toBnNum(due)}টি ভুল প্রশ্ন আজ আবার দেখুন` : bank.length ? `${toBnNum(bank.length)}টি প্রশ্ন জমা আছে` : "এখনো কোনো ভুল প্রশ্ন জমা হয়নি",
      run: bank.length ? handleMistakeBankTrigger : null },
    { id: `vocab-${units}`, icon: "book-a", title: "Vocabulary অনুশীলন",
      text: `${toBnNum(units)}টি লেসন ইউনিট প্রস্তুত`,
      run: () => navigateTo("/vocabulary/units") },
    { id: `bookmark-${marks}`, icon: "bookmark", title: "বুকমার্ক",
      text: marks ? `${toBnNum(marks)}টি সংরক্ষিত প্রশ্ন` : "এখনো কোনো প্রশ্ন বুকমার্ক করা হয়নি",
      run: marks ? handleBookmarksTrigger : null },
    { id: "past-questions-soon", icon: "info", title: "বিগত বছরের প্রশ্ন", text: "শীঘ্রই যোগ হবে", run: null }
  ];
}

// only entries the student can act on count as unread
function getUnreadIds() {
  const read = getNotifRead();
  return getNotifications().filter(n => n.run && !read.includes(n.id)).map(n => n.id);
}

function updateNotifBadge() {
  const badge = document.querySelector("#notif-btn .notif-badge-num");
  if (!badge) return;
  const count = getUnreadIds().length;
  badge.textContent = toBnNum(count);
  badge.classList.toggle("hidden", count === 0);
}

function renderNotifications() {
  const items = getNotifications();
  const unread = getUnreadIds();
  const list = document.getElementById("notif-list");
  list.innerHTML = items.slice(0, notifShowAll ? items.length : NOTIF_PREVIEW).map(n => `
    <li>
      <button type="button" class="notif-item ${unread.includes(n.id) ? "unread" : ""}" data-id="${n.id}">
        <span class="notif-item-icon">${icon(n.icon, 20)}</span>
        <span class="notif-item-text"><strong>${n.title}</strong><small>${n.text}</small></span>
        <span class="notif-dot" aria-hidden="true"></span>
      </button>
    </li>`).join("");

  const all = document.getElementById("notif-all");
  all.textContent = notifShowAll ? "কম দেখুন" : `সব দেখুন (${toBnNum(items.length)})`;
  all.setAttribute("aria-expanded", String(notifShowAll));
  all.classList.toggle("hidden", items.length <= NOTIF_PREVIEW);
  document.getElementById("notif-read-all").disabled = unread.length === 0;
  updateNotifBadge();
}

function setupNotifications() {
  const button = document.getElementById("notif-btn");
  const backdrop = document.getElementById("notif-backdrop");
  if (!button || !backdrop) return;
  const sheet = backdrop.querySelector(".notif-sheet");
  const head = backdrop.querySelector(".notif-head");

  const close = () => {
    sheet.style.transform = "";
    backdrop.classList.add("hidden");
    button.focus({ preventScroll: true });
  };

  button.addEventListener("click", () => {
    const rect = button.getBoundingClientRect();
    backdrop.style.setProperty("--notif-top", `${rect.bottom + 10}px`);
    backdrop.style.setProperty("--notif-right", `${Math.max(12, window.innerWidth - rect.right)}px`);
    notifShowAll = false;
    renderNotifications();
    backdrop.classList.remove("hidden");
    requestAnimationFrame(() => sheet.focus({ preventScroll: true }));
  });

  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop || e.target.closest("#notif-close")) return close();
    if (e.target.closest("#notif-all")) {
      notifShowAll = !notifShowAll;
      return renderNotifications();
    }
    if (e.target.closest("#notif-read-all")) {
      markNotifRead(getUnreadIds());
      return renderNotifications();
    }
    const item = e.target.closest(".notif-item");
    if (!item) return;
    const entry = getNotifications().find(n => n.id === item.dataset.id);
    markNotifRead([item.dataset.id]);
    renderNotifications();
    if (entry?.run) {
      close();
      entry.run();
    }
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !backdrop.classList.contains("hidden")) close();
  });

  // Phone: drag the header down to dismiss
  let startY = null;
  head.addEventListener("pointerdown", (e) => {
    if (window.innerWidth > 768 || e.target.closest("button")) return;
    startY = e.clientY;
    head.setPointerCapture(e.pointerId);
    sheet.style.transition = "none";
  });
  head.addEventListener("pointermove", (e) => {
    if (startY !== null) sheet.style.transform = `translateY(${Math.max(0, e.clientY - startY)}px)`;
  });
  const release = (e) => {
    if (startY === null) return;
    const moved = e.clientY - startY;
    startY = null;
    sheet.style.transition = "";
    if (moved > 90) close();
    else sheet.style.transform = "";
  };
  head.addEventListener("pointerup", release);
  head.addEventListener("pointercancel", release);

  updateNotifBadge();
}

// ==============================================================================
// MODAL & GLOBAL LISTENERS
// ==============================================================================
function renderTargetModal() {
  if (!targetsList) return;
  targetsList.innerHTML = TARGET_CONFIGS.admission.streams.map(stream => {
    const active = stream.id === modalSelectedStream;
    return `
      <button type="button" class="unit-option ${active ? 'active' : ''}" data-stream-id="${stream.id}" role="radio" aria-checked="${active}">
        <span class="unit-option-icon">${icon(stream.icon, 22)}</span>
        <span class="unit-option-text"><strong>${stream.title}</strong><small>${stream.desc}</small></span>
        <span class="unit-option-mark">${icon("check", 14)}</span>
      </button>
    `;
  }).join("");

  // Update selection in place so focus stays and the change can animate
  targetsList.querySelectorAll(".unit-option").forEach(option => {
    option.addEventListener("click", () => {
      modalSelectedStream = option.dataset.streamId;
      targetsList.querySelectorAll(".unit-option").forEach(o => {
        const on = o === option;
        o.classList.toggle("active", on);
        o.setAttribute("aria-checked", on);
      });
    });
  });
}

// Used when an account brings its unit to a new phone
function applyUnit(id) {
  if (!TARGET_CONFIGS.admission.streams.some(s => s.id === id)) return;
  currentStreamId = id;
  modalSelectedStream = id;
  localStorage.setItem("conceptmcq_stream", id);
  renderTargetUI();
  renderTargetModal();
}

// Step 1 is the unit, step 2 the universities. The first time through, both are asked.
let onboardStep = 1;
let modalUniversities = [];
const targetTitle = document.getElementById("unit-sheet-title");
const targetSubtitle = document.querySelector("#target-modal-backdrop .modal-subtitle");
const uniList = document.createElement("div");
uniList.className = "uni-chips";
uniList.hidden = true;
targetsList.after(uniList);
const skipTargetBtn = document.createElement("button");
skipTargetBtn.type = "button";
skipTargetBtn.className = "unit-skip";
confirmTargetBtn.after(skipTargetBtn);

function renderUniversities() {
  uniList.innerHTML = UNIVERSITIES.map(([id, name]) =>
    `<button type="button" data-uni="${id}" aria-pressed="${modalUniversities.includes(id)}">${name}</button>`).join("");
}

// Step 0 is the goal (admission or job), step 1 the unit (or the job target), step 2 the universities.
// The first time through, all are asked. Job students skip the universities.
let modalTrack = "admission";
let modalFlow = false; // opened from the profile: goal, unit and universities in one go
let modalJobTarget = "";
let modalSecondUnit = "";

const goalList = document.createElement("div");
goalList.className = "targets-list unit-list";
goalList.setAttribute("role", "radiogroup");
goalList.hidden = true;
targetsList.before(goalList);

const jobList = document.createElement("div");
jobList.className = "uni-chips";
jobList.hidden = true;
targetsList.after(jobList);

const secondUnitBox = document.createElement("div");
secondUnitBox.className = "second-unit";
secondUnitBox.hidden = true;
targetsList.after(secondUnitBox);

const goalLinkBtn = document.createElement("button");
goalLinkBtn.type = "button";
goalLinkBtn.className = "unit-skip goal-link";
goalLinkBtn.hidden = true;
skipTargetBtn.before(goalLinkBtn);

function renderGoals() {
  goalList.innerHTML = GOALS.map(g => `
    <button type="button" class="unit-option ${g.id === modalTrack ? "active" : ""}" data-goal="${g.id}" role="radio" aria-checked="${g.id === modalTrack}">
      <span class="unit-option-icon">${icon(g.icon, 22)}</span>
      <span class="unit-option-text"><strong>${g.title}</strong><small>${g.desc}</small></span>
      <span class="unit-option-mark">${icon("check", 14)}</span>
    </button>`).join("");
}

function renderJobTargets() {
  jobList.innerHTML = JOB_TARGETS.map(([id, name]) =>
    `<button type="button" data-job="${id}" aria-pressed="${modalJobTarget === id}">${name}</button>`).join("");
}

// "বিভাগ পরিবর্তন": a student can add a second unit
function renderSecondUnit() {
  const others = TARGET_CONFIGS.admission.streams.filter(s => s.id !== modalSelectedStream);
  if (others.some(s => s.id === modalSecondUnit) === false) modalSecondUnit = "";
  secondUnitBox.innerHTML = `
    <p class="second-unit-title">বিভাগ পরিবর্তন করতে পারেন? দ্বিতীয় ইউনিটও বেছে নিন (ঐচ্ছিক)</p>
    <div class="uni-chips">
      <button type="button" data-second="" aria-pressed="${modalSecondUnit === ""}">দরকার নেই</button>
      ${others.map(s => `<button type="button" data-second="${s.id}" aria-pressed="${modalSecondUnit === s.id}">${s.short === "মেড" ? "মেডিকেল" : s.title}</button>`).join("")}
    </div>`;
}

function isFirstOnboarding() {
  return localStorage.getItem(ONBOARDED_KEY) !== "1";
}

function setOnboardStep(step) {
  onboardStep = step;
  const first = isFirstOnboarding() || modalFlow;
  const job = modalTrack === "job";
  targetTitle.textContent = step === 0 ? "আপনার লক্ষ্য কী?" : step === 1 ? (job ? "কোন চাকরির প্রস্তুতি?" : "আপনার ইউনিট বেছে নিন") : "কোথায় পরীক্ষা দেবেন?";
  targetSubtitle.textContent = step === 0
    ? "পরে প্রোফাইল থেকে বদলাতে পারবেন"
    : step === 1
      ? (job ? "চাকরির প্রশ্ন শিগগিরই আসছে, এর মধ্যে সাধারণ বিষয়গুলো অনুশীলন করতে পারবেন" : (first ? "পরে প্রোফাইল থেকে বদলাতে পারবেন" : "উপরের বাটন থেকে যেকোনো সময় বদলাতে পারবেন"))
      : "একাধিক বাছতে পারেন";
  goalList.hidden = step !== 0;
  targetsList.hidden = !(step === 1 && !job);
  secondUnitBox.hidden = targetsList.hidden;
  jobList.hidden = !(step === 1 && job);
  uniList.hidden = step !== 2;
  confirmTargetBtn.textContent = step === 2 ? (first ? "শুরু করুন" : "সংরক্ষণ করুন")
    : step === 1 && job ? (first ? "শুরু করুন" : "সংরক্ষণ করুন")
    : (first || step === 0 ? "পরের ধাপ" : "নিশ্চিত করুন");
  skipTargetBtn.hidden = !first;
  skipTargetBtn.textContent = step === 2 ? "এখনো ঠিক করিনি" : "আগে ঘুরে দেখি";
  goalLinkBtn.hidden = step !== 1;
  goalLinkBtn.textContent = `লক্ষ্য বদলান (এখন: ${GOALS.find(g => g.id === modalTrack).title})`;
  if (step === 0) renderGoals();
  if (step === 1 && job) renderJobTargets();
  if (step === 1 && !job) renderSecondUnit();
  if (step === 2) renderUniversities();
}

function saveChoices() {
  localStorage.setItem(TRACK_KEY, modalTrack);
  localStorage.setItem(JOB_TARGET_KEY, modalJobTarget);
  localStorage.setItem(SECOND_UNIT_KEY, modalTrack === "admission" ? modalSecondUnit : "");
  if (modalTrack === "admission") localStorage.setItem(MAIN_UNIT_KEY, modalSelectedStream);
  if (typeof applyTrackView === "function") applyTrackView();
}

function finishOnboarding() {
  modalFlow = false;
  localStorage.setItem(ONBOARDED_KEY, "1");
  localStorage.setItem(UNIVERSITIES_KEY, JSON.stringify(modalUniversities));
  saveChoices();
  cloud.trackOnboarding(currentStreamId, modalUniversities);
  if (cloud.state.user) cloud.saveProfile(profileFields());
  closeTargetModalDialog();
  if (FEATURES.questionBank) cloud.bank.sample(getUnitSubjects().map(x => x.id), 40).then(refreshQuestionCounts);
}

// The choices that go to the account. The new columns come from migration 20261218.
function profileFields() {
  return {
    unit: currentStreamId, universities: modalUniversities,
    track: modalTrack, job_target: modalJobTarget, second_unit: modalTrack === "admission" ? modalSecondUnit : ""
  };
}

goalList.addEventListener("click", (e) => {
  const id = e.target.closest("[data-goal]")?.dataset.goal;
  if (!id) return;
  modalTrack = id;
  renderGoals();
  goalList.querySelector(`[data-goal="${id}"]`)?.focus();
});

jobList.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-job]");
  if (!btn) return;
  modalJobTarget = btn.dataset.job;
  renderJobTargets();
  jobList.querySelector(`[data-job="${modalJobTarget}"]`)?.focus();
});

secondUnitBox.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-second]");
  if (!btn) return;
  modalSecondUnit = btn.dataset.second;
  renderSecondUnit();
  secondUnitBox.querySelector(`[data-second="${modalSecondUnit}"]`)?.focus();
});

targetsList.addEventListener("click", () => {
  // The second-unit choices depend on the first unit
  if (!secondUnitBox.hidden) renderSecondUnit();
});

goalLinkBtn.addEventListener("click", () => setOnboardStep(0));

uniList.addEventListener("click", (e) => {
  const id = e.target.closest("[data-uni]")?.dataset.uni;
  if (!id) return;
  modalUniversities = modalUniversities.includes(id) ? modalUniversities.filter(u => u !== id) : [...modalUniversities, id];
  renderUniversities();
  uniList.querySelector(`[data-uni="${id}"]`)?.focus();
});

skipTargetBtn.addEventListener("click", () => {
  if (onboardStep !== 2) return closeTargetModalDialog();
  modalUniversities = [];
  finishOnboarding();
});

function openTargetModal(step = 1) {
  modalSelectedTarget = currentTargetId;
  modalSelectedStream = currentStreamId;
  modalUniversities = getUniversities();
  modalTrack = access.getTrack();
  modalJobTarget = access.getJobTarget();
  modalSecondUnit = access.getSecondUnit();
  modalFlow = step === 0 && !isFirstOnboarding();
  renderTargetModal();
  setOnboardStep(step);
  targetModal.classList.remove("hidden");
}

function closeTargetModalDialog() {
  targetModal.classList.add("hidden");
}

function setupMobileDock() {
  const dockHome = document.getElementById("dock-home-btn");
  const dockStudy = document.getElementById("dock-study-btn");

  if (dockHome) {
    dockHome.addEventListener("click", () => {
      clearInterval(examTimer);
      examView.classList.add("hidden");
      resultView.classList.add("hidden");
      navigateTo("/");
      setActiveDockItem("dock-home-btn");
    });
  }

  if (dockStudy) {
    dockStudy.addEventListener("click", () => {
      dockHome.click();
      document.getElementById("home-practice")?.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveDockItem("dock-study-btn");
    });
  }

  const dockExam = document.getElementById("dock-explore-btn");
  if (dockExam) {
    dockExam.addEventListener("click", () => {
      openExamCenter();
    });
  }

}

function setActiveDockItem(btnId) {
  document.querySelectorAll(".dock-item").forEach(item => {
    item.classList.toggle("active", item.id === btnId);
  });
}

function setupKeyboardShortcuts() {
  window.addEventListener("keydown", (e) => {
    if (examView.classList.contains("hidden") || document.querySelector("dialog[open]")) return;
    if (["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName)) return;

    const key = e.key.toLowerCase();
    if (["1", "ক"].includes(key)) {
      selectOption(currentQIndex, 0);
    } else if (["2", "খ"].includes(key)) {
      selectOption(currentQIndex, 1);
    } else if (["3", "গ"].includes(key)) {
      selectOption(currentQIndex, 2);
    } else if (["4", "ঘ"].includes(key)) {
      selectOption(currentQIndex, 3);
    } else if (key === "enter") {
      if (document.activeElement?.tagName === "BUTTON") return;
      scrollToQuestion(Math.min(currentQIndex + 1, currentQuestions.length - 1));
    } else if (key === "b") {
      const q = currentQuestions[currentQIndex];
      if (q) toggleBookmark(q);
    } else if (key === "r") {
      toggleBlurBtn.click();
    } else if (key === "s") {
      toggleStrikeBtn.click();
    } else if (key === "escape") {
      examView.classList.remove("palette-open");
    }
  });
}

function handleMistakeBankTrigger() {
  const bank = getRevisionBank();
  if (bank.length === 0) {
    showToast("আপনার ভুল উত্তর ব্যাংক বর্তমানে খালি! পরীক্ষায় ভুল করা প্রশ্নগুলো এখানে জমা হবে।", "info");
  } else {
    currentQuestions = [...bank];
    document.getElementById("exam-category-badge").textContent = `ভুল উত্তর ব্যাংক (${bank.length}টি প্রশ্ন)`;
    currentExamMode = "mistake_bank";
    startExamSession(10 * 60);
    showToast(`ভুল উত্তর ব্যাংক থেকে ${bank.length}টি প্রশ্ন লোড করা হয়েছে`, "success");
  }
}

function handleBookmarksTrigger() {
  const bookmarks = getBookmarks();
  if (bookmarks.length === 0) {
    showToast("আপনার কোনো বুকমার্ক করা প্রশ্ন নেই! পড়ার সময় বুকমার্ক আইকনে ক্লিক করে সংরক্ষণ করুন।", "info");
  } else {
    currentQuestions = [...bookmarks];
    document.getElementById("exam-category-badge").textContent = `বুকমার্ক প্রশ্নসমূহ (${bookmarks.length}টি)`;
    currentExamMode = "bookmarks";
    startExamSession(10 * 60);
    showToast(`বুকমার্ক থেকে ${bookmarks.length}টি প্রশ্ন লোড করা হয়েছে`, "success");
  }
}

// ==============================================================================
// CUSTOM CONCEPT & CHAPTER QUIZ BUILDER LOGIC
// ==============================================================================
function openCustomQuizModal(preselectedSubjectId = null) {
  const jobSubjects = window.jobCustomSubjects ? window.jobCustomSubjects() : null;
  const subjectList = jobSubjects && jobSubjects.length ? jobSubjects : getUnitSubjects().filter(s => SUBJECT_CHAPTERS_MAP[s.id]);

  customSubjectSelect.innerHTML = subjectList.map(s => `
    <option value="${s.id}">${s.name}</option>
  `).join("");

  const chosenSubId = subjectList.some(s => s.id === preselectedSubjectId)
    ? preselectedSubjectId
    : subjectList[0].id;

  customSubjectSelect.value = chosenSubId;
  updateChaptersForSubject(chosenSubId);

  customQuizModal.classList.remove("hidden");
}

function updateChaptersForSubject(subjectId) {
  const subData = SUBJECT_CHAPTERS_MAP[subjectId];
  if (!subData || !subData.chapters || subData.chapters.length === 0) {
    customChapterSelect.innerHTML = `<option value="all">সকল অধ্যায় (কমন)</option>`;
    customConceptSelect.innerHTML = `<option value="all">সকল কনসেপ্ট</option>`;
    return;
  }

  customChapterSelect.innerHTML = subData.chapters.map(ch => `
    <option value="${ch.id}">${ch.title}</option>
  `).join("");

  updateConceptsForChapter(subjectId, subData.chapters[0].id);
}

function updateConceptsForChapter(subjectId, chapterId) {
  const subData = SUBJECT_CHAPTERS_MAP[subjectId];
  if (!subData) return;

  const chapter = subData.chapters.find(c => c.id === chapterId);
  if (!chapter || !chapter.concepts || chapter.concepts.length === 0) {
    customConceptSelect.innerHTML = `<option value="all">অধ্যায়ের সকল কনসেপ্ট</option>`;
    return;
  }

  customConceptSelect.innerHTML = chapter.concepts.map(con => `
    <option value="${con.id}">${con.title}</option>
  `).join("");
}

function closeCustomQuizModalDialog() {
  customQuizModal.classList.add("hidden");
}

function startCustomQuizFromSelection() {
  const subId = customSubjectSelect.value;
  const chId = customChapterSelect.value;
  const conId = customConceptSelect.value;

  const subData = SUBJECT_CHAPTERS_MAP[subId];
  const subName = subData?.name || "কাস্টম প্র্যাকটিস";
  const chData = subData?.chapters?.find(c => c.id === chId);
  const chName = chData?.title || "অধ্যায় কুইজ";
  const conData = chData?.concepts?.find(c => c.id === conId);
  const conName = conData?.title || "";

  // Filtering Hierarchy: Concept -> Chapter -> Subject -> Fallback
  let filtered = [];
  if (conId && conId !== "all") {
    filtered = ALL_SAMPLE_QUESTIONS.filter(q => q.subjectId === subId && q.conceptId === conId);
  }
  if (filtered.length === 0 && chId && chId !== "all") {
    filtered = ALL_SAMPLE_QUESTIONS.filter(q => q.subjectId === subId && q.chapterId === chId);
  }
  if (filtered.length === 0) {
    filtered = ALL_SAMPLE_QUESTIONS.filter(q => q.subjectId === subId);
  }
  if (filtered.length === 0) {
    showToast(`${subName}: প্রশ্ন শীঘ্রই যোগ হবে`, "info");
    return;
  }

  currentQuestions = [...filtered].sort(() => 0.5 - Math.random()).slice(0, selectedQuizCount);

  // Set Exam category badge & mode
  document.getElementById("exam-category-badge").textContent = `${subName} • ${chName}`;
  currentExamMode = "custom_concept";

  closeCustomQuizModalDialog();
  startExamSession(selectedQuizDurationMins * 60);

  const conceptNote = (conId && conId !== "all") ? ` (${conName})` : "";
  showToast(`${subName} • ${chName}${conceptNote} এর ওপর কুইজ শুরু হয়েছে!`, "success");
}

function runRandomRapidQuiz() {
  const shuffled = [...ALL_SAMPLE_QUESTIONS].sort(() => 0.5 - Math.random()).slice(0, 5);
  currentQuestions = shuffled;
  document.getElementById("exam-category-badge").textContent = "র‍্যাপিড ফায়ার কুইজ (৫ মিনিট)";
  currentExamMode = "rapid";
  startExamSession(5 * 60);
  showToast("র‍্যাপিড ফায়ার শুরু! ৫ মিনিটে ৫টি প্রশ্ন সমাধান করুন", "warning");
}

function handleRapidQuizTrigger() {
  openCustomQuizModal();
}

// ==============================================================================
// VOCABULARY MULTI-PAGE ROUTER & CONTROLLERS
// Routes: /vocabulary, /vocabulary/units, /vocabulary/units/:unitId
// ==============================================================================

let currentVocabUnitId = null;
let currentVocabUnitMode = 'browse'; // browse | flashcards | quiz | mistakes
let currentFlashcardIndex = 0;
let isFlashcardFlipped = false;

// Central SPA View Switcher
function showPage(viewId) {
  const views = [
    "dashboard-view",
    "exam-view",
    "result-view",
    "profile-view",
    "vocab-home-view",
    "vocab-units-view",
    "vocab-unit-view",
    "vocab-practice-view",
    "member-view",
    "ws-view",
    "qbank-view",
    "topics-view"
  ];

  views.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      if (id === viewId) {
        el.classList.remove("hidden");
      } else {
        el.classList.add("hidden");
      }
    }
  });

  // Focused full-screen compact mode across ALL Vocabulary views (keeps Banglalink Home untouched)
  const vocabViews = ["vocab-home-view", "vocab-units-view", "vocab-unit-view", "vocab-practice-view", "ws-view", "qbank-view", "topics-view"];
  const isFocusedVocab = vocabViews.includes(viewId);
  const telcoHeader = document.querySelector(".header.telco-header");
  const mobileDock = document.getElementById("mobile-dock");
  const mascotBtn = document.getElementById("floating-study-buddy-btn");
  if (telcoHeader) telcoHeader.classList.toggle("hidden", isFocusedVocab);
  if (mobileDock) mobileDock.classList.toggle("hidden", isFocusedVocab);
  if (mascotBtn) mascotBtn.classList.toggle("hidden", isFocusedVocab);
  document.body.classList.toggle("vocab-unit-focused", isFocusedVocab);

  window.scrollTo({ top: 0, behavior: "instant" });
}

// Router dispatcher
const BASE_PATH = new URL(document.baseURI).pathname.replace(/\/$/, "");

function handleRoute(pathname) {
  let path = pathname || window.location.pathname;
  if (BASE_PATH && path.startsWith(BASE_PATH + "/")) path = path.slice(BASE_PATH.length);
  const cleanPath = path.replace(/\/index\.html$/, "") || "/";

  if (cleanPath === "/" || cleanPath === "") {
    showPage("dashboard-view");
    return;
  }

  if (cleanPath === "/profile") {
    renderProfilePage();
    showPage("profile-view");
    setActiveDockItem("dock-profile-btn");
    return;
  }

  // Topic chooser of subject practice
  if (renderTopicRoute(cleanPath)) {
    showPage("topics-view");
    return;
  }

  // Question bank (js/qbank.js)
  if (typeof renderQbankRoute === "function" && renderQbankRoute(cleanPath)) {
    showPage("qbank-view");
    return;
  }

  // Word Smart Stories (js/wordsmart.js)
  if (typeof renderWordSmartRoute === "function" && renderWordSmartRoute(cleanPath)) {
    showPage("ws-view");
    return;
  }

  if (cleanPath === "/vocabulary") {
    renderVocabHomePage();
    if (typeof wsRefreshHomeCard === "function") wsRefreshHomeCard();
    showPage("vocab-home-view");
    return;
  }

  if (cleanPath === "/vocabulary/units") {
    renderVocabUnitsListPage();
    showPage("vocab-units-view");
    return;
  }

  // Route: /vocabulary/units/:unitId/practice (Practice Page)
  const practiceMatch = cleanPath.match(/^\/vocabulary\/units\/([^/]+)\/practice$/);
  if (practiceMatch) {
    const rawUnitId = decodeURIComponent(practiceMatch[1]);
    renderVocabUnitPracticePage(rawUnitId);
    showPage("vocab-practice-view");
    return;
  }

  const unitMatch = cleanPath.match(/^\/vocabulary\/units\/([^/]+)$/);
  if (unitMatch) {
    const rawUnitId = decodeURIComponent(unitMatch[1]);
    renderVocabUnitDetailPage(rawUnitId);
    showPage("vocab-unit-view");
    return;
  }

  // Packages, payment and the admin page (js/membership.js)
  if (typeof renderMemberRoute === "function" && renderMemberRoute(cleanPath)) {
    showPage("member-view");
    setActiveDockItem("dock-profile-btn");
    return;
  }

  // Fallback to dashboard
  showPage("dashboard-view");
}

function navigateTo(path, push = true) {
  if (push && window.location.pathname !== BASE_PATH + path) {
    window.history[window.history.state?.layer ? "replaceState" : "pushState"]({ path }, "", BASE_PATH + path);
  }
  handleRoute(path);
}

// Vocabulary-Only Home (/)
function renderVocabOnlyHome() {
  const container = document.getElementById("vocab-only-home-list");
  if (!container) return;

  const lessonUnits = getVocabLessonUnits();
  const countBadge = document.getElementById("vocab-only-count-badge");
  if (countBadge) countBadge.textContent = `${toBnNum(lessonUnits.length)}টি ইউনিট`;

  const badgeColors = ['vmu-badge-blue', 'vmu-badge-pink', 'vmu-badge-green', 'vmu-badge-purple'];

  container.innerHTML = lessonUnits.map((unit, idx) => {
    const unitSlug = unit.lesson_unit.toLowerCase().replace(/\s+/g, "_");
    const badgeClass = badgeColors[idx % badgeColors.length];
    return `
      <div class="vocab-minimal-unit-card" data-slug="${unitSlug}" style="cursor:pointer;">
        <div class="vmu-header-row" style="margin-bottom:0;">
          <div class="vmu-num-badge ${badgeClass}">${toBnNum(unit.sort_order)}</div>
          <div class="vmu-info">
            <h3 class="vmu-title">${unit.lesson_unit}</h3>
            <span class="vmu-count">${toBnNum(unit.words.length)}টি শব্দ</span>
          </div>
          <span class="vtf-arrow">›</span>
        </div>
      </div>
    `;
  }).join("");

  container.querySelectorAll(".vocab-minimal-unit-card").forEach(card => {
    card.addEventListener("click", () => {
      currentVocabUnitMode = "browse";
      navigateTo(`/vocabulary/units/${card.dataset.slug}`);
    });
  });
}

// Page 1: Vocabulary Home (/vocabulary)
function renderVocabHomePage() {
  const lessonUnits = getVocabLessonUnits();
  const totalUnits = lessonUnits.length;
  const totalWords = VOCAB_ITEMS.length;

  const mistakes = getVocabMistakes();
  
  const unitsCountEl = document.getElementById("vocab-home-units-count");
  if (unitsCountEl) unitsCountEl.textContent = `${toBnNum(totalUnits)}টি ইউনিট`;

  const wordsCountEl = document.getElementById("vocab-home-words-count");
  if (wordsCountEl) wordsCountEl.textContent = `${toBnNum(totalWords)}টি শব্দ`;

  const mistakesCountEl = document.getElementById("vocab-home-mistakes-count");
  if (mistakesCountEl) mistakesCountEl.textContent = `${toBnNum(mistakes.length)}টি ভুল শব্দ`;

  const statsProgressEl = document.getElementById("vocab-home-stats-progress");
  if (statsProgressEl) {
    const masteredCount = getMasteredVocabCount();
    const pct = totalWords > 0 ? Math.round((masteredCount / totalWords) * 100) : 0;
    statsProgressEl.textContent = `${toBnNum(pct)}% সম্পন্ন`;
  }
  if (typeof vhRefreshMeta === "function") vhRefreshMeta();
}

function toBnNum(val) {
  const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return String(val).replace(/\d/g, d => bnDigits[d]);
}

// Page 2: Unit List Page (/vocabulary/units)
// Minimalist card design matching reference: Numbered badge + Title + Count + 2 action buttons (অনুশীলন / পরীক্ষা)
// DOES NOT LOAD WORDS HERE!
function renderVocabUnitsListPage() {
  const container = document.getElementById("vocab-compact-units-list");
  if (!container) return;

  const lessonUnits = getVocabLessonUnits();
  const totalWords = lessonUnits.reduce((sum, u) => sum + u.words.length, 0);

  const summarySub = document.getElementById("vocab-units-summary-sub");
  if (summarySub) {
    summarySub.textContent = `${toBnNum(lessonUnits.length)}টি ইউনিট • ${toBnNum(totalWords)}টি শব্দ`;
  }

  // Flashcard top option: allow selecting flashcard right at the start
  const flashcardBanner = document.getElementById("vocab-units-flashcard-btn");
  if (flashcardBanner && lessonUnits.length > 0) {
    flashcardBanner.onclick = () => {
      const firstSlug = lessonUnits[0].lesson_unit.toLowerCase().replace(/\s+/g, "_");
      currentVocabUnitMode = "flashcards";
      navigateTo(`/vocabulary/units/${firstSlug}`);
    };
  }

  if (lessonUnits.length === 0) {
    container.innerHTML = `
      <div class="empty-state-card" style="padding: 24px; text-align: center; color: var(--text-muted);">
        <p>বর্তমানে কোনো লেসন ইউনিট পাওয়া যায়নি।</p>
      </div>
    `;
    return;
  }

  const badgeColors = ['vmu-badge-blue', 'vmu-badge-pink', 'vmu-badge-green', 'vmu-badge-purple'];

  container.innerHTML = lessonUnits.map((unit, idx) => {
    const unitSlug = unit.lesson_unit.toLowerCase().replace(/\s+/g, "_");
    const total = unit.words.length;
    const badgeClass = badgeColors[idx % badgeColors.length];

    return `
      <div class="vocab-minimal-unit-card" data-unit-slug="${unitSlug}">
        <div class="vmu-header-row" data-action="detail" data-slug="${unitSlug}">
          <div class="vmu-num-badge ${badgeClass}">${toBnNum(unit.sort_order)}</div>
          <div class="vmu-info">
            <h3 class="vmu-title">${unit.lesson_unit}</h3>
            <span class="vmu-count">${toBnNum(total)}টি প্রশ্ন</span>
          </div>
        </div>
        <div class="vmu-actions-row">
          <button type="button" class="vmu-btn vmu-btn-practice" data-slug="${unitSlug}">অনুশীলন</button>
          <button type="button" class="vmu-btn vmu-btn-exam" data-slug="${unitSlug}" data-name="${unit.lesson_unit}">পরীক্ষা</button>
        </div>
      </div>
    `;
  }).join("");

  container.querySelectorAll(".vmu-header-row").forEach(row => {
    row.addEventListener("click", () => {
      navigateTo(`/vocabulary/units/${row.dataset.slug}`);
    });
  });

  container.querySelectorAll(".vmu-btn-practice").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      currentVocabUnitMode = "browse";
      navigateTo(`/vocabulary/units/${btn.dataset.slug}`);
    });
  });

  container.querySelectorAll(".vmu-btn-exam").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      currentVocabUnitMode = "quiz";
      navigateTo(`/vocabulary/units/${btn.dataset.slug}`);
    });
  });
}

// In-Memory state for Vocabulary Unit Detail Screen (No localStorage used per requirement)
const vocabUnitMemory = {
  unitId: null,
  showAnswers: false,
  answers: new Map(), // qId -> { selectedIndex, isCorrect }
};

// Page 3: Unit Detail Page (/vocabulary/units/:unitId)
// Words for a unit should be loaded only when a mode is selected, not when the unit list loads.
function renderVocabUnitDetailPage(unitId) {
  const lessonUnits = getVocabLessonUnits();
  
  const unit = lessonUnits.find(u => 
    u.lesson_unit.toLowerCase().replace(/\s+/g, "_") === unitId.toLowerCase() ||
    u.lesson_unit.toLowerCase() === unitId.toLowerCase()
  ) || lessonUnits[0];

  if (!unit) {
    navigateTo("/vocabulary/units");
    return;
  }

  currentVocabUnitId = unit.lesson_unit;
  currentFlashcardIndex = 0;
  isFlashcardFlipped = false;

  // Reset or initialize in-memory state when switching units
  if (vocabUnitMemory.unitId !== unit.lesson_unit) {
    vocabUnitMemory.unitId = unit.lesson_unit;
    vocabUnitMemory.showAnswers = false;
    vocabUnitMemory.answers.clear();
  }

  const backBtn = document.getElementById("vocab-unit-back-btn");
  if (backBtn) {
    backBtn.onclick = () => navigateTo("/vocabulary/units");
  }

  const breadcrumbTitle = document.getElementById("vocab-unit-breadcrumb-title");
  if (breadcrumbTitle) breadcrumbTitle.textContent = unit.lesson_unit;

  const headerTitle = document.getElementById("vocab-unit-header-title");
  if (headerTitle) headerTitle.textContent = unit.lesson_unit;

  const headerCount = document.getElementById("vocab-unit-header-count");
  if (headerCount) headerCount.textContent = `${toBnNum(unit.words.length)}টি শব্দ`;

  const modeSelector = document.getElementById("vocab-modes-selector");
  if (modeSelector) {
    modeSelector.querySelectorAll(".vuc-mode[data-mode], .vocab-mode-card[data-mode]").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.mode === currentVocabUnitMode);
      btn.onclick = () => {
        modeSelector.querySelectorAll(".vuc-mode[data-mode], .vocab-mode-card[data-mode]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentVocabUnitMode = btn.dataset.mode;
        // Words are loaded ONLY when a mode is selected:
        renderVocabUnitModeContent(unit, currentVocabUnitMode);
      };
    });
  }

  // 4th box in mode bar: Show/Hide Answers toggle
  const topToggleBtn = document.getElementById("vuc-toggle");
  const topToggleLabel = document.getElementById("vuc-toggle-label");
  function syncTopToggleUI() {
    if (topToggleBtn) topToggleBtn.classList.toggle("on", vocabUnitMemory.showAnswers);
    if (topToggleLabel) topToggleLabel.textContent = vocabUnitMemory.showAnswers ? "উত্তর অন" : "উত্তর অফ";
  }
  if (topToggleBtn) {
    syncTopToggleUI();
    topToggleBtn.onclick = () => {
      vocabUnitMemory.showAnswers = !vocabUnitMemory.showAnswers;
      syncTopToggleUI();
      if (currentVocabUnitMode === "browse" || currentVocabUnitMode === "quiz") {
        renderVocabUnitModeContent(unit, currentVocabUnitMode);
      }
    };
  }

  // Render the currently selected mode (defaults to 'browse')
  renderVocabUnitModeContent(unit, currentVocabUnitMode);
}

// Mode content renderer (Lazy loads words only when mode is selected)
function renderVocabUnitModeContent(unit, mode) {
  const container = document.getElementById("vocab-unit-mode-content");
  if (!container) return;

  if (mode === "browse" || mode === "quiz") {
    // Both "শব্দ দেখা" and "কুইজ" render ALL questions serially on one scrollable page
    const isQuizMode = (mode === "quiz");
    const questions = getUnitPracticeQuestions(unit);
    const labels = ['ক', 'খ', 'গ', 'ঘ', 'ঙ'];

    const getScoreStats = () => {
      let correct = 0;
      let answered = 0;
      questions.forEach(q => {
        const ans = vocabUnitMemory.answers.get(q.id);
        if (ans !== undefined) {
          answered++;
          if (ans.isCorrect) correct++;
        }
      });
      return { correct, answered, total: questions.length };
    };

    const stats = getScoreStats();
    const allUnits = getVocabLessonUnits();
    const currentIdx = allUnits.findIndex(u => u.lesson_unit === unit.lesson_unit);
    const nextUnit = (currentIdx > -1 && currentIdx + 1 < allUnits.length) ? allUnits[currentIdx + 1] : null;
    const nextUnitSlug = nextUnit ? nextUnit.lesson_unit.toLowerCase().replace(/\s+/g, "_") : null;

    container.innerHTML = `
      <div class="vuc-list" id="vuc-list"></div>
    `;

    const list = container.querySelector("#vuc-list");
    const scoreBadge = null;
    const resetBtn = container.querySelector("#vuc-quiz-reset");

    function updateScoreUI() {
      if (!scoreBadge) return;
      const s = getScoreStats();
      scoreBadge.textContent = `স্কোর: ${toBnNum(s.correct)}/${toBnNum(s.total)}`;
    }

    function renderQuestions() {
      list.innerHTML = "";
      questions.forEach((q, qi) => {
        const card = document.createElement("div");
        card.className = "vuc-q";
        card.dataset.qid = q.id;

        card.innerHTML = `
          <div class="vuc-q-head"><span class="vuc-q-num">${toBnNum(qi + 1)}।</span>
          <p class="vuc-q-text">${q.question || q.text}</p></div>
          <div class="vuc-opts"></div>
          <div class="vuc-ans-note"></div>
          <div class="vuc-explain hidden"></div>
        `;

        const opts = card.querySelector(".vuc-opts");
        const note = card.querySelector(".vuc-ans-note");

        const existingAnswer = vocabUnitMemory.answers.get(q.id);
        const hasAnswered = existingAnswer !== undefined;
        const correctIndex = (q.correctIndex !== undefined) ? q.correctIndex : q.answer;
        const correctSet = q.correctIndices || [correctIndex];

        const explain = card.querySelector(".vuc-explain");
        const showExplanation = () => {
          if (!q.explanation) return;
          const answerText = correctSet.map(ci => `${labels[ci]}. ${q.options[ci]}`).join(", ");
          // plain-text explanations become one point per sentence; HTML ones are already laid out
          const body = q.explanation.includes("<")
            ? q.explanation
            : `<ul>${q.explanation.split(/(?<=।)\s+/).map(line => `<li>${line}</li>`).join("")}</ul>`;
          explain.innerHTML = `
            <div class="vuc-explain-answer">সঠিক উত্তর: <strong>${answerText}</strong></div>
            <div class="vuc-explain-title">ব্যাখ্যা</div>
            ${body}
            ${q.source ? `<div class="vuc-explain-source">পরীক্ষায় এসেছে: ${q.source}</div>` : ""}
          `;
          explain.classList.remove("hidden");
        };
        if (hasAnswered || vocabUnitMemory.showAnswers) showExplanation();

        q.options.forEach((optText, oi) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "vuc-opt";
          btn.innerHTML = `
            <span class="k">${labels[oi] || String.fromCharCode(65 + oi)}</span>
            <span class="opt-text">${optText}</span>
            <span class="mark"></span>
          `;

          if (hasAnswered) {
            btn.disabled = true;
            if (correctSet.includes(oi)) {
              btn.classList.add("right");
              btn.querySelector(".mark").innerHTML = icon("check", 16);
            } else if (oi === existingAnswer.selectedIndex && !existingAnswer.isCorrect) {
              btn.classList.add("wrong");
              btn.querySelector(".mark").innerHTML = icon("x", 16);
            }
          } else if (vocabUnitMemory.showAnswers) {
            if (correctSet.includes(oi)) {
              btn.classList.add("right");
              btn.querySelector(".mark").innerHTML = icon("check", 16);
            }
          }

          btn.addEventListener("click", () => {
            if (vocabUnitMemory.answers.has(q.id)) return;
            const isCorrect = correctSet.includes(oi);
            vocabUnitMemory.answers.set(q.id, { selectedIndex: oi, isCorrect });

            opts.querySelectorAll(".vuc-opt").forEach(b => b.disabled = true);

            if (isCorrect) {
              btn.classList.add("right", "pop");
              btn.querySelector(".mark").innerHTML = icon("check", 16);
              // a question can have two right answers: show both
              correctSet.forEach(ci => {
                opts.children[ci].classList.add("right");
                opts.children[ci].querySelector(".mark").innerHTML = icon("check", 16);
              });
              note.textContent = "সঠিক উত্তর!";
              note.className = "vuc-ans-note ok";
            } else {
              btn.classList.add("wrong");
              btn.querySelector(".mark").innerHTML = icon("x", 16);
              correctSet.forEach(ci => {
                const correctBtn = opts.children[ci];
                if (!correctBtn) return;
                correctBtn.classList.add("right");
                correctBtn.querySelector(".mark").innerHTML = icon("check", 16);
              });
              note.textContent = "ভুল — সঠিক উত্তর সবুজ দেখানো হয়েছে";
              note.className = "vuc-ans-note bad";
            }
            showExplanation();
            updateScoreUI();
          });

          opts.appendChild(btn);
        });

        if (hasAnswered) {
          if (existingAnswer.isCorrect) {
            note.textContent = "সঠিক উত্তর!";
            note.className = "vuc-ans-note ok";
          } else {
            note.textContent = "ভুল — সঠিক উত্তর সবুজ দেখানো হয়েছে";
            note.className = "vuc-ans-note bad";
          }
        }

        list.appendChild(card);
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        vocabUnitMemory.answers.clear();
        updateScoreUI();
        renderQuestions();
      });
    }

    renderQuestions();
  } else if (mode === "flashcards") {
    // Mode 2: "ফ্ল্যাশকার্ড"
    renderFlashcardViewer(unit, container);
  } else if (mode === "mistakes") {
    // Mode 4: "এই Unit-এর ভুল শব্দ"
    const mistakes = getVocabMistakesForUnit(unit.lesson_unit);
    if (mistakes.length === 0) {
      container.innerHTML = `
        <div class="vocab-empty-mistakes">
          <div class="vem-icon">${icon("party-popper", 40)}</div>
          <h4>এই ইউনিটে কোনো ভুল শব্দ নেই!</h4>
          <p>আপনি ${unit.lesson_unit}-এর সবগুলো শব্দ চমৎকারভাবে আয়ত্ত করেছেন অথবা এখনও কুইজ দেননি।</p>
          <button class="vocab-quiz-btn" id="mistake-start-quiz-btn" style="margin-top: 12px;">
            ${unit.lesson_unit} কুইজ দিয়ে যাচাই করুন →
          </button>
        </div>
      `;
      const btn = document.getElementById("mistake-start-quiz-btn");
      if (btn) {
        btn.addEventListener("click", () => {
          const uId = unit.lesson_unit.toLowerCase().replace(/\s+/g, "_");
          startVocabularyQuizForUnit(unit.lesson_unit, uId);
        });
      }
    } else {
      container.innerHTML = `
        <div class="vocab-words-grid">
          ${mistakes.map(w => `
            <div class="vocab-word-card vocab-mistake-card" id="card-${w.id}">
              <div class="vocab-card-top">
                <span class="vocab-headword">${w.word}</span>
                <span class="vocab-mistake-badge">ভুল উত্তর হয়েছিল</span>
              </div>
              <div class="vocab-meaning-bn">${w.meaning_bn}</div>
              ${w.meaning_en ? `<div class="vocab-meaning-en">${w.meaning_en}</div>` : ''}
              ${w.example ? `<div class="vocab-example-box">"${w.example}"</div>` : ''}
            </div>
          `).join("")}
        </div>
      `;
    }
  }
}

// Interactive Flashcard Viewer
function renderFlashcardViewer(unit, container) {
  if (!unit.words || unit.words.length === 0) {
    container.innerHTML = `<p style="text-align: center; color: var(--text-muted);">শব্দ পাওয়া যায়নি।</p>`;
    return;
  }

  const currentWord = unit.words[currentFlashcardIndex] || unit.words[0];
  const total = unit.words.length;

  container.innerHTML = `
    <div class="vocab-flashcard-wrapper">
      <div class="flashcard-status-bar">
        <span>শব্দ ${currentFlashcardIndex + 1} / ${total}</span>
        <span class="flashcard-hint">ট্যাপ করে অর্থ দেখুন</span>
      </div>

      <div class="vocab-flashcard ${isFlashcardFlipped ? 'flipped' : ''}" id="current-flashcard">
        <!-- Front side: Word & POS -->
        <div class="flashcard-front">
          <span class="fc-headword">${currentWord.word}</span>
          ${currentWord.part_of_speech ? `<span class="fc-pos">(${currentWord.part_of_speech})</span>` : ''}
          <span class="fc-tap-prompt">অর্থ ও বিস্তারিত দেখতে কার্ডে ট্যাপ করুন</span>
        </div>

        <!-- Back side: Bengali meaning, English meaning, synonyms, example -->
        <div class="flashcard-back">
          <div class="fc-meaning-bn">${currentWord.meaning_bn}</div>
          ${currentWord.meaning_en ? `<div class="fc-meaning-en">${currentWord.meaning_en}</div>` : ''}
          ${(currentWord.synonyms && currentWord.synonyms.length) ? `
            <div class="fc-synonyms">
              <strong>Synonyms:</strong> ${currentWord.synonyms.join(", ")}
            </div>
          ` : ''}
          ${currentWord.example ? `
            <div class="fc-example">
              "${currentWord.example}"
            </div>
          ` : ''}
        </div>
      </div>

      <div class="flashcard-controls">
        <button type="button" class="fc-nav-btn" id="fc-prev-btn" ${currentFlashcardIndex === 0 ? 'disabled' : ''}>
          ${icon("arrow-left", 16)} পূর্ববর্তী
        </button>
        <button type="button" class="fc-flip-btn" id="fc-flip-btn">
          ${isFlashcardFlipped ? 'সামনে দেখুন' : 'অর্থ উল্টান'}
        </button>
        <button type="button" class="fc-nav-btn" id="fc-next-btn" ${currentFlashcardIndex === total - 1 ? 'disabled' : ''}>
          পরবর্তী ${icon("arrow-right", 16)}
        </button>
      </div>
    </div>
  `;

  const cardEl = document.getElementById("current-flashcard");
  if (cardEl) {
    cardEl.addEventListener("click", () => {
      isFlashcardFlipped = !isFlashcardFlipped;
      cardEl.classList.toggle("flipped", isFlashcardFlipped);
      const flipBtn = document.getElementById("fc-flip-btn");
      if (flipBtn) flipBtn.textContent = isFlashcardFlipped ? 'সামনে দেখুন' : 'অর্থ উল্টান';
    });
  }

  const flipBtn = document.getElementById("fc-flip-btn");
  if (flipBtn) {
    flipBtn.addEventListener("click", () => {
      isFlashcardFlipped = !isFlashcardFlipped;
      if (cardEl) cardEl.classList.toggle("flipped", isFlashcardFlipped);
      flipBtn.textContent = isFlashcardFlipped ? 'সামনে দেখুন' : 'অর্থ উল্টান';
    });
  }

  const prevBtn = document.getElementById("fc-prev-btn");
  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      if (currentFlashcardIndex > 0) {
        currentFlashcardIndex--;
        isFlashcardFlipped = false;
        renderFlashcardViewer(unit, container);
      }
    });
  }

  const nextBtn = document.getElementById("fc-next-btn");
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      if (currentFlashcardIndex < total - 1) {
        currentFlashcardIndex++;
        isFlashcardFlipped = false;
        renderFlashcardViewer(unit, container);
      }
    });
  }
}

// Helpers for progress & mistakes
function getVocabMistakes() {
  const bank = getRevisionBank();
  return bank.filter(q => q.subjectId === "vocabulary");
}

function getVocabMistakesForUnit(unitName) {
  const mistakes = getVocabMistakes();
  return mistakes.filter(q => q.category && q.category.includes(unitName));
}

function getMasteredVocabCount() {
  const saved = localStorage.getItem("conceptmcq_vocab_mastered");
  if (!saved) return 0;
  try {
    return JSON.parse(saved).length || 0;
  } catch (e) {
    return 0;
  }
}

function getMasteredCountForUnit(unitName) {
  return 0; // Default until user completes quizzes
}

function startVocabularyQuizForUnit(unitName, unitId) {
  let unitQuestions = ALL_SAMPLE_QUESTIONS.filter(q => q.subjectId === "vocabulary" && (q.chapterId === unitId || q.category.includes(unitName)));
  
  if (unitQuestions.length === 0) {
    const unit = getVocabLessonUnits().find(u => u.lesson_unit === unitName);
    if (unit) unitQuestions = getUnitPracticeQuestions(unit);
  }

  if (unitQuestions.length === 0) {
    showToast(`${unitName} এর জন্য প্র্যাকটিস কুইজ প্রস্তুত হচ্ছে...`, "info");
    return;
  }

  currentQuestions = [...unitQuestions];
  document.getElementById("exam-category-badge").textContent = `Vocabulary • ${unitName} (${unitQuestions.length}টি প্রশ্ন)`;
  currentExamMode = "standard";
  startExamSession(10 * 60);
  showToast(`Vocabulary ${unitName} কুইজ শুরু হয়েছে!`, "success");
}

// ==============================================================================
// VOCABULARY UNIT PRACTICE PAGE (/vocabulary/units/:unitId/practice)
// ==============================================================================
let vocabPracticeFilter = "all";
let vocabPracticeRevealedQuestions = new Set();

function getVocabAnswersHiddenState() {
  const stored = localStorage.getItem("conceptmcq_vocab_hide_answers");
  return stored !== null ? stored === "true" : true; // Default: hidden ("উত্তর অফ")
}

function setVocabAnswersHiddenState(hidden) {
  localStorage.setItem("conceptmcq_vocab_hide_answers", hidden ? "true" : "false");
}

function getVocabReadQuestions() {
  try {
    return new Set(JSON.parse(localStorage.getItem("conceptmcq_vocab_read_questions") || "[]"));
  } catch (e) {
    return new Set();
  }
}

function markVocabQuestionRead(qId) {
  const set = getVocabReadQuestions();
  set.add(qId);
  localStorage.setItem("conceptmcq_vocab_read_questions", JSON.stringify([...set]));
}

function getVocabFlaggedQuestions() {
  try {
    return new Set(JSON.parse(localStorage.getItem("conceptmcq_vocab_flagged_questions") || "[]"));
  } catch (e) {
    return new Set();
  }
}

function toggleVocabQuestionFlag(qId) {
  const set = getVocabFlaggedQuestions();
  if (set.has(qId)) {
    set.delete(qId);
  } else {
    set.add(qId);
  }
  localStorage.setItem("conceptmcq_vocab_flagged_questions", JSON.stringify([...set]));
}

let vocabPracticeSelectedOptions = new Map(); // Stores selected option index per questionId

function renderVocabUnitPracticePage(unitId) {
  const lessonUnits = getVocabLessonUnits();
  const unit = lessonUnits.find(u => 
    u.lesson_unit.toLowerCase().replace(/\s+/g, "_") === unitId.toLowerCase() ||
    u.lesson_unit.toLowerCase() === unitId.toLowerCase()
  ) || lessonUnits[0];

  if (!unit) {
    navigateTo("/vocabulary/units");
    return;
  }

  const unitSlug = unit.lesson_unit.toLowerCase().replace(/\s+/g, "_");

  const headTitle = document.getElementById("vocab-practice-header-title");
  if (headTitle) headTitle.textContent = `${unit.lesson_unit}`;

  // Back button -> return to /vocabulary/units
  const backBtn = document.getElementById("vocab-practice-back-btn");
  if (backBtn) {
    backBtn.onclick = () => navigateTo(`/vocabulary/units`);
  }

  // Get Questions for this unit
  const questions = getUnitPracticeQuestions(unit);

  // Progress Pill updating
  function updatePracticeProgressBar() {
    const readSet = getVocabReadQuestions();
    const completedCount = questions.filter(q => readSet.has(q.id)).length;
    const total = questions.length;
    const pText = document.getElementById("vocab-practice-progress-text");
    if (pText) pText.textContent = `${toBnNum(completedCount)}/${toBnNum(total)}`;
  }

  // 1. Toggle Answers Chip logic ("উত্তর অফ" / "উত্তর অন")
  const toggleBtn = document.getElementById("vocab-toggle-answers-btn");
  const toggleLabel = document.getElementById("vocab-toggle-answers-label");
  const indicatorDot = document.getElementById("vocab-toggle-indicator-dot");

  function updateToggleChipUI() {
    const isHidden = getVocabAnswersHiddenState();
    if (toggleLabel) {
      toggleLabel.textContent = isHidden ? "উত্তর অফ" : "উত্তর অন";
    }
    if (toggleBtn) {
      toggleBtn.classList.toggle("answers-off", isHidden);
      toggleBtn.classList.toggle("answers-on", !isHidden);
    }
    if (indicatorDot) {
      indicatorDot.className = `toggle-indicator-dot ${isHidden ? 'off' : 'on'}`;
    }
  }

  if (toggleBtn) {
    updateToggleChipUI();
    toggleBtn.onclick = (e) => {
      e.stopPropagation();
      const newHidden = !getVocabAnswersHiddenState();
      setVocabAnswersHiddenState(newHidden);
      if (newHidden) {
        vocabPracticeSelectedOptions.clear();
        vocabPracticeRevealedQuestions.clear();
      }
      updateToggleChipUI();
      renderQuestionsList();
    };
  }

  // 2. Filter Expand Button ("ফিল্টার")
  const filterExpandBtn = document.getElementById("vocab-filter-expand-btn");
  const filtersContainer = document.getElementById("vocab-practice-filters");
  if (filterExpandBtn && filtersContainer) {
    filterExpandBtn.onclick = () => {
      filtersContainer.classList.toggle("hidden");
      filterExpandBtn.classList.toggle("active", !filtersContainer.classList.contains("hidden"));
    };
  }

  // 3. Mark All Read Button ("সব পড়া হয়েছে")
  const markAllReadBtn = document.getElementById("vocab-mark-all-read-btn");
  if (markAllReadBtn) {
    markAllReadBtn.onclick = () => {
      const readSet = getVocabReadQuestions();
      questions.forEach(q => readSet.add(q.id));
      localStorage.setItem("conceptmcq_vocab_read_questions", JSON.stringify([...readSet]));
      updatePracticeProgressBar();
      renderQuestionsList();
      showToast("সবগুলো প্রশ্ন পড়া হয়েছে হিসেবে চিহ্নিত হয়েছে", "success");
    };
  }

  // Sub-filter Chips setup
  if (filtersContainer) {
    filtersContainer.querySelectorAll(".vocab-filter-chip[data-filter]").forEach(chip => {
      chip.classList.toggle("active", chip.dataset.filter === vocabPracticeFilter);
      chip.onclick = () => {
        filtersContainer.querySelectorAll(".vocab-filter-chip[data-filter]").forEach(c => c.classList.remove("active"));
        chip.classList.add("active");
        vocabPracticeFilter = chip.dataset.filter;
        renderQuestionsList();
      };
    });
  }

  const bnOptionLetters = ['ক', 'খ', 'গ', 'ঘ', 'ঙ'];

  // Render Questions list
  function renderQuestionsList() {
    const container = document.getElementById("vocab-practice-questions-list");
    if (!container) return;

    const readSet = getVocabReadQuestions();
    const bookmarks = getBookmarks();
    const mistakeBank = getVocabMistakes();
    const flaggedSet = getVocabFlaggedQuestions();
    const isAnswersHidden = getVocabAnswersHiddenState();

    // Filter questions based on active filter
    let filtered = questions.filter(q => {
      if (vocabPracticeFilter === "unread") return !readSet.has(q.id);
      if (vocabPracticeFilter === "read") return readSet.has(q.id);
      if (vocabPracticeFilter === "bookmarked") return bookmarks.some(b => b.id === q.id);
      if (vocabPracticeFilter === "mistakes") return mistakeBank.some(m => m.id === q.id);
      if (vocabPracticeFilter === "flagged") return flaggedSet.has(q.id);
      return true; // "all"
    });

    updatePracticeProgressBar();

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="empty-state-card" style="padding: 32px 16px; text-align: center; color: var(--text-muted); background: var(--bg-card); border: 1.5px solid var(--border-light); border-radius: 16px;">
          <p style="font-size: 15px; margin: 0;">এই ফিল্টারে কোনো প্রশ্ন পাওয়া যায়নি।</p>
        </div>
      `;
      return;
    }

    container.innerHTML = filtered.map((q, idx) => {
      const isBookmarked = bookmarks.some(b => b.id === q.id);
      const isFlagged = flaggedSet.has(q.id);
      const isRead = readSet.has(q.id);
      const selectedIdx = vocabPracticeSelectedOptions.has(q.id) ? vocabPracticeSelectedOptions.get(q.id) : null;
      const hasAnswered = selectedIdx !== null;
      const showResult = !isAnswersHidden || hasAnswered;
      const isWrong = hasAnswered && selectedIdx !== q.correctIndex;

      return `
        <div class="vocab-practice-q-card" id="vpq-${q.id}" data-qid="${q.id}">
          <div class="vpq-top-row">
            <div class="vpq-meta-left">
              <span class="vpq-q-title">${toBnNum(idx + 1)}।</span>
              ${isWrong ? '<span class="vpq-wrong-pill">ভুল</span>' : ''}
            </div>
            <div class="vpq-meta-actions">
              <button type="button" class="vpq-icon-circle-btn vpq-read-btn ${isRead ? 'active-read' : ''}" data-qid="${q.id}" title="পড়া হয়েছে">
                ${icon("check", 16)}
              </button>
              <button type="button" class="vpq-icon-circle-btn vpq-bookmark-btn ${isBookmarked ? 'active-bm' : ''}" data-qid="${q.id}" title="বুকমার্ক">
                ${icon("bookmark", 16)}
              </button>
              <button type="button" class="vpq-icon-circle-btn vpq-flag-btn ${isFlagged ? 'active-flag' : ''}" data-qid="${q.id}" title="ফ্ল্যাগ করুন">
                ${icon("flag", 16)}
              </button>
            </div>
          </div>

          <div class="vpq-question-text">${q.question}</div>

          <!-- Options: ALWAYS visible; bland/neutral when "উত্তর অফ" and not yet tapped -->
          <div class="vpq-options-grid">
            ${q.options.map((opt, oIdx) => {
              let optStateClass = "";
              let statusSymbol = "";

              if (showResult) {
                if (oIdx === q.correctIndex) {
                  optStateClass = "correct-option";
                  statusSymbol = `<span class="vpq-opt-status correct">${icon("check", 16)}</span>`;
                } else if (hasAnswered && oIdx === selectedIdx && oIdx !== q.correctIndex) {
                  optStateClass = "wrong-option";
                  statusSymbol = `<span class="vpq-opt-status wrong">${icon("x", 16)}</span>`;
                }
              }

              return `
                <button type="button" class="vpq-option ${optStateClass}" data-qid="${q.id}" data-oidx="${oIdx}">
                  <span class="vpq-opt-letter">${bnOptionLetters[oIdx] || String.fromCharCode(65 + oIdx)}</span>
                  <span class="vpq-opt-text">${opt}</span>
                  ${statusSymbol}
                </button>
              `;
            }).join("")}
          </div>

          <!-- Explanation Card (Hidden when "উত্তর অফ" until an option is tapped; visible when "উত্তর অন") -->
          <div class="vpq-explanation-card ${showResult ? '' : 'hidden'}">
            <div class="vpq-exp-header">
              <span class="vpq-exp-info-badge">i</span>
              <strong>ব্যাখ্যা</strong>
            </div>
            <div class="vpq-exp-body">${q.explanation}</div>
          </div>
        </div>
      `;
    }).join("");

    // Direct Option Selection Listener
    container.querySelectorAll(".vpq-option").forEach(optBtn => {
      optBtn.addEventListener("click", () => {
        const qId = optBtn.dataset.qid;
        const oIdx = parseInt(optBtn.dataset.oidx, 10);
        vocabPracticeSelectedOptions.set(qId, oIdx);
        markVocabQuestionRead(qId);

        // If wrong answer, save to revision/mistake bank
        const targetQ = questions.find(item => item.id === qId);
        if (targetQ && oIdx !== targetQ.correctIndex) {
          saveToRevisionBank([targetQ]);
        }

        renderQuestionsList();
      });
    });

    // Read toggle listener
    container.querySelectorAll(".vpq-read-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const qId = btn.dataset.qid;
        const rSet = getVocabReadQuestions();
        if (rSet.has(qId)) rSet.delete(qId);
        else rSet.add(qId);
        localStorage.setItem("conceptmcq_vocab_read_questions", JSON.stringify([...rSet]));
        renderQuestionsList();
      });
    });

    // Bookmark action
    container.querySelectorAll(".vpq-bookmark-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const qId = btn.dataset.qid;
        const targetQ = questions.find(item => item.id === qId);
        if (targetQ) {
          toggleBookmark(targetQ);
          renderQuestionsList();
        }
      });
    });

    // Flag action
    container.querySelectorAll(".vpq-flag-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const qId = btn.dataset.qid;
        toggleVocabQuestionFlag(qId);
        renderQuestionsList();
      });
    });

    renderMath();
  }

  // Initial render
  renderQuestionsList();
}

// Subject-agnostic content batch importer (supports 5-7 day vocabulary drops & future subjects)
const CONTENT_IMPORT_BATCHES = [];

function importContentBatch(batch) {
  if (!batch || !Array.isArray(batch.items)) return 0;
  CONTENT_IMPORT_BATCHES.push({
    batch_id: batch.batch_id || `batch_${Date.now()}`,
    subject: batch.subject || "vocabulary",
    imported_at: batch.imported_at || new Date().toISOString(),
    content_version: batch.content_version || 1,
    count: batch.items.length
  });

  let added = 0;
  batch.items.forEach(item => {
    const normalized = {
      ...item,
      subject: item.subject || batch.subject || "vocabulary",
      section: item.section || batch.section || "vocabulary",
      admission_unit: item.admission_unit || batch.admission_unit || "kha",
      content_version: item.content_version || batch.content_version || 1
    };
    const existingIdx = VOCAB_ITEMS.findIndex(v => v.id === normalized.id);
    if (existingIdx > -1) {
      VOCAB_ITEMS[existingIdx] = normalized;
    } else {
      VOCAB_ITEMS.push(normalized);
      added++;
    }
  });
  return added;
}

// Universal adapter: builds MCQ questions from any subject's content items
function buildQuestionsFromContentItems(items, subjectId = "vocabulary", unitLabel = "Unit 1") {
  const unitSlug = unitLabel.toLowerCase().replace(/\s+/g, "_");
  const pool = VOCAB_ITEMS.length > 0 ? VOCAB_ITEMS : items;

  return items.map((item) => {
    // If item already carries explicit MCQ fields (for other subjects or pre-authored items)
    if (item.question && Array.isArray(item.options) && item.options.length >= 2) {
      return {
        id: item.id,
        subjectId: item.subjectId || subjectId,
        chapterId: item.chapterId || unitSlug,
        conceptId: item.conceptId || item.id,
        category: item.category || `${subjectId} (${unitLabel})`,
        question: item.question,
        options: item.options,
        correctIndex: item.correctIndex ?? 0,
        correctIndices: item.correctIndices,
        explanation: item.explanation || "",
        source: item.source || "",
        content_version: item.content_version || 1
      };
    }

    // Build vocabulary MCQ from standardized vocab_items schema
    const otherWords = pool.filter(o => o.id !== item.id);
    const wrongDistractors = otherWords.slice(0, 3).map(o => o.meaning_bn);
    const correctText = item.meaning_bn;
    const allOpts = [correctText, ...wrongDistractors].filter(Boolean);
    allOpts.sort();
    const correctIdx = allOpts.indexOf(correctText);

    return {
      id: `q_gen_${item.id}`,
      subjectId,
      chapterId: unitSlug,
      conceptId: item.id,
      category: `${item.subject || subjectId} (${unitLabel})`,
      question: `What is the appropriate meaning or context of '${item.word}'?`,
      options: allOpts,
      correctIndex: correctIdx,
      explanation: `
        <strong>শব্দার্থ ও কনসেপ্ট:</strong><br>
        • <strong>${item.word} (${item.part_of_speech || 'noun'}):</strong> ${item.meaning_bn}<br>
        ${item.meaning_en ? `• <em>${item.meaning_en}</em><br>` : ''}
        ${(item.synonyms && item.synonyms.length) ? `• <strong>Synonyms:</strong> ${item.synonyms.join(", ")}<br>` : ''}
        ${(item.antonyms && item.antonyms.length) ? `• <strong>Antonyms:</strong> ${item.antonyms.join(", ")}<br>` : ''}
        ${item.example ? `• <strong>Example:</strong> "${item.example}"<br>` : ''}
        ${item.source ? `• <strong>উৎস:</strong> ${item.source}` : ''}
      `,
      content_version: item.content_version || 1
    };
  });
}

window.ConceptContentImporter = {
  importBatch: importContentBatch,
  getBatches: () => [...CONTENT_IMPORT_BATCHES]
};

function getUnitPracticeQuestions(unit) {
  const unitSlug = unit.lesson_unit.toLowerCase().replace(/\s+/g, "_");
  const directQuestions = ALL_SAMPLE_QUESTIONS.filter(q => 
    q.subjectId === "vocabulary" && (
      q.chapterId === unitSlug ||
      q.chapterId === unit.lesson_unit.toLowerCase() ||
      (q.category && q.category.toLowerCase().includes(unit.lesson_unit.toLowerCase()))
    )
  );

  const existingConceptIds = new Set(directQuestions.map(q => q.conceptId || q.id));
  const remainingItems = unit.words.filter(w => !existingConceptIds.has(w.id));
  const generatedQuestions = buildQuestionsFromContentItems(remainingItems, "vocabulary", unit.lesson_unit);

  return [...directQuestions, ...generatedQuestions];
}

function setupEventListeners() {
  if (targetSwitcherBtn) targetSwitcherBtn.addEventListener("click", () => openTargetModal());
  if (closeTargetModal) closeTargetModal.addEventListener("click", closeTargetModalDialog);
  
  if (targetModal) targetModal.addEventListener("click", (e) => {
    if (e.target === targetModal) closeTargetModalDialog();
  });

  if (confirmTargetBtn) confirmTargetBtn.addEventListener("click", () => {
    if (onboardStep === 0) return setOnboardStep(1);
    if (onboardStep === 2) return finishOnboarding();
    if (modalTrack === "job") {
      // Job questions are not in the app yet. The choice is kept so the right ones open later.
      saveChoices();
      if (cloud.state.user) cloud.saveProfile(profileFields());
      if (isFirstOnboarding() || modalFlow) return finishOnboarding();
      closeTargetModalDialog();
      showToast("চাকরির লক্ষ্য সংরক্ষণ হয়েছে", "success");
      return;
    }
    currentTargetId = modalSelectedTarget;
    currentStreamId = modalSelectedStream;
    localStorage.setItem("conceptmcq_target", currentTargetId);
    localStorage.setItem("conceptmcq_stream", currentStreamId);
    saveChoices();
    renderTargetUI();
    // First time, or from the profile: the universities come next, in the same sheet
    if (isFirstOnboarding() || modalFlow) return setOnboardStep(2);
    closeTargetModalDialog();

    const streamObj = TARGET_CONFIGS.admission.streams.find(s => s.id === currentStreamId);
    showToast(`${streamObj.title} বেছে নেওয়া হয়েছে`, "success");
    if (cloud.state.user) cloud.saveProfile(profileFields());
    if (FEATURES.questionBank) cloud.bank.sample(getUnitSubjects().map(x => x.id), 40).then(refreshQuestionCounts);
  });

  const logoBtnEl = document.getElementById("logo-btn");
  if (logoBtnEl) logoBtnEl.addEventListener("click", () => {
    clearInterval(examTimer);
    examView.classList.add("hidden");
    resultView.classList.add("hidden");
    dashboardView.classList.remove("hidden");
    setActiveDockItem("dock-home-btn");
  });

  if (startLiveExamBtn) startLiveExamBtn.addEventListener("click", () => {
    currentQuestions = getUnitPool();
    document.getElementById("exam-category-badge").textContent = "আজকের লাইভ মডেল টেস্ট";
    currentExamMode = "live";
    startExamSession(15 * 60);
  });

  exitExamBtn.addEventListener("click", () => {
    if (examRules.review) return closeReview();
    appDialog({
      title: "পরীক্ষা থেকে বের হবেন?", message: "এই পরীক্ষার উত্তরগুলো জমা হবে না।",
      confirmText: "বের হন", cancelText: "চালিয়ে যান", destructive: true, iconName: "triangle-alert", stats: getExamStats
    }).then((yes) => {
      if (!yes) return;
      clearInterval(examTimer);
      examView.classList.add("hidden");
      handleRoute(window.location.pathname);  // back to where the exam was started
    });
  });

  examQuestionList.addEventListener("click", onExamListClick);

  questionProgressLabel.addEventListener("click", (e) => {
    e.stopPropagation();
    examView.classList.toggle("palette-open");
  });

  examView.addEventListener("click", (e) => {
    if (!e.target.closest(".exam-sidebar-col")) examView.classList.remove("palette-open");
  });

  document.getElementById("review-exam-btn").addEventListener("click", reviewExam);
  document.getElementById("retry-wrong-btn").addEventListener("click", () => {
    currentQuestions = getWrongQuestions();
    document.getElementById("exam-category-badge").textContent = "ভুল প্রশ্ন আবার";
    startExamSession(0);
  });

  finishExamBtn.addEventListener("click", () => {
    if (examRules.review) return closeReview();
    appDialog({
      title: "পরীক্ষা জমা দেবেন?", message: "জমা দিলে উত্তর আর বদলানো যাবে না।",
      confirmText: "জমা দিন", cancelText: "আরেকবার দেখি", iconName: "circle-check", stats: getExamStats
    }).then((yes) => {
      if (yes) submitExam();
    });
  });

  retakeExamBtn.addEventListener("click", () => {
    startExamSession(examRules.seconds, examRules);
  });

  backHomeBtn.addEventListener("click", () => {
    navigateTo("/");
    setActiveDockItem("dock-home-btn");
  });

  toggleBlurBtn.addEventListener("click", () => {
    isBlurModeActive = !isBlurModeActive;
    toggleBlurBtn.classList.toggle("active", isBlurModeActive);
    toggleBlurBtn.setAttribute("aria-pressed", String(isBlurModeActive));
    examQuestionList.classList.toggle("blurred", isBlurModeActive);
    showToast(isBlurModeActive ? "অপশন ঢাকা হলো, প্রশ্নে চাপ দিলে দেখা যাবে" : "অপশন আবার দেখা যাচ্ছে", "info");
  });

  toggleStrikeBtn.addEventListener("click", () => {
    isEliminationModeActive = !isEliminationModeActive;
    toggleStrikeBtn.classList.toggle("active", isEliminationModeActive);
    toggleStrikeBtn.setAttribute("aria-pressed", String(isEliminationModeActive));
    showToast(isEliminationModeActive ? "যে অপশনে চাপবেন সেটা কাটা যাবে" : "বাদ দেওয়ার মোড বন্ধ", "info");
  });

  // Feature Tiles Triggers (Desktop + Mobile IDs)
  ["tile-mistake-bank-m"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", handleMistakeBankTrigger);
  });

  ["tile-bookmarks-m"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", handleBookmarksTrigger);
  });

  ["tile-rapid-quiz-m"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", handleRapidQuizTrigger);
  });

  // Custom Concept & Chapter Quiz Modal Listeners
  if (closeCustomQuizModal) {
    closeCustomQuizModal.addEventListener("click", closeCustomQuizModalDialog);
  }
  if (customQuizModal) {
    customQuizModal.addEventListener("click", (e) => {
      if (e.target === customQuizModal) closeCustomQuizModalDialog();
    });
  }
  if (customSubjectSelect) {
    customSubjectSelect.addEventListener("change", (e) => {
      updateChaptersForSubject(e.target.value);
    });
  }
  if (customChapterSelect) {
    customChapterSelect.addEventListener("change", (e) => {
      updateConceptsForChapter(customSubjectSelect.value, e.target.value);
    });
  }
  if (quizLengthOptions) {
    quizLengthOptions.querySelectorAll(".quiz-length-pill").forEach(pill => {
      pill.addEventListener("click", () => {
        quizLengthOptions.querySelectorAll(".quiz-length-pill").forEach(p => p.classList.remove("active"));
        pill.classList.add("active");
        selectedQuizCount = parseInt(pill.dataset.count, 10) || 5;
        selectedQuizDurationMins = parseInt(pill.dataset.mins, 10) || 5;
      });
    });
  }
  if (startCustomQuizBtn) {
    startCustomQuizBtn.addEventListener("click", startCustomQuizFromSelection);
  }
  if (randomRapidBtn) {
    randomRapidBtn.addEventListener("click", () => {
      closeCustomQuizModalDialog();
      runRandomRapidQuiz();
    });
  }

  setupNotifications();

  // Vocabulary Modal Events
  // Router click delegation for all [data-route] links
  document.addEventListener("click", (e) => {
    const routeEl = e.target.closest("[data-route]");
    if (routeEl) {
      e.preventDefault();
      const route = routeEl.getAttribute("data-route");
      if (route) navigateTo(route);
    }
  });

  // Browser back / forward button listener (popstate)
  window.addEventListener("popstate", (e) => {
    if (typeof wsPopstate === "function" && wsPopstate()) return;
    if (typeof vhPopstate === "function" && vhPopstate()) return;
    handleRoute(window.location.pathname);
  });

  // Vocabulary Home Card click handlers
  const cardAllWords = document.getElementById("card-vocab-all-words");
  if (cardAllWords) {
    cardAllWords.addEventListener("click", () => {
      navigateTo("/vocabulary/units");
    });
  }

  const cardMistakes = document.getElementById("card-vocab-mistakes");
  if (cardMistakes) {
    cardMistakes.addEventListener("click", () => {
      const mistakes = getVocabMistakes();
      if (mistakes.length === 0) {
        showToast("বর্তমানে আপনার কোনো ভুল শব্দ নেই! কুইজে ভুল হলে তা এখানে জমা হবে।", "info");
      } else {
        navigateTo("/vocabulary/units");
      }
    });
  }

  const cardStats = document.getElementById("card-vocab-stats");
  if (cardStats) {
    cardStats.addEventListener("click", () => {
      const total = VOCAB_ITEMS.length;
      const units = getVocabLessonUnits().length;
      showToast(`ভোকাবুলারি পরিসংখ্যান: মোট ${units}টি ইউনিট এবং ${total}টি উচ্চ-ফ্রিকোয়েন্সি শব্দ রয়েছে।`, "info");
    });
  }

  // Feature item in All Features sheet
  const fItemVocab = document.getElementById("f-item-vocab");
  if (fItemVocab) {
    fItemVocab.addEventListener("click", () => {
      const allFeaturesModal = document.getElementById("all-features-modal-backdrop");
      if (allFeaturesModal) allFeaturesModal.classList.add("hidden");
      
      navigateTo("/vocabulary");
    });
  }
}

// Start
document.addEventListener("DOMContentLoaded", () => {
  init();
  setupMobileDock();
  setupKeyboardShortcuts();
  initTelcoHomeScreen();

  // A refresh on a deep link lands on 404.html first, which saved the address
  try {
    const saved = sessionStorage.getItem("conceptmcq_deeplink");
    sessionStorage.removeItem("conceptmcq_deeplink");
    if (saved && saved.startsWith(BASE_PATH + "/") && window.location.pathname.replace(/\/$/, "") === BASE_PATH) {
      window.history.replaceState(null, "", saved);
    }
  } catch (e) { /* storage blocked */ }

  // Initial Route Dispatch based on current URL
  handleRoute(window.location.pathname);

  // Register PWA Service Worker for Offline / App Wrapping
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(err => {
      console.log('SW register non-critical:', err);
    });
  }

  // Initialize Master Mobile Hero Slider
  initMobileHeroSlider();
});

// ==============================================================================
// MASTER DYNAMIC MOBILE HERO SLIDER LOGIC
// Height 33vh • Touch-Swipe • WebP Support • Supabase Sync • Auto-play (3s)
// ==============================================================================
let sliderItems = [];
let currentSlideIndex = 0;
let sliderAutoPlayTimer = null;
let touchStartX = 0;
let touchEndX = 0;

const defaultMobileSliders = [
  {
    id: "slide-1",
    image_url: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
    destination_link: "#live-exam"
  },
  {
    id: "slide-2",
    image_url: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80",
    destination_link: "#model-test"
  },
  {
    id: "slide-3",
    image_url: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80",
    destination_link: "#subjects"
  }
];

async function initMobileHeroSlider() {
  const track = document.getElementById("mobile-slider-track");
  const dotsContainer = document.getElementById("slider-pagination-dots");
  if (!track || !dotsContainer) return;

  // Fetch sliders from Supabase or Fallback
  sliderItems = await fetchMobileSliders();
  renderMobileSlider(sliderItems);
  setupSliderTouchControls();
  startSliderAutoPlay();
  setupSliderAdmin();
}

async function fetchMobileSliders() {
  try {
    if (typeof supabaseClient !== "undefined" && supabaseClient) {
      const now = new Date().toISOString();
      const { data, error } = await supabaseClient
        .from('mobile_sliders')
        .select('*')
        .eq('is_active', true)
        .gt('end_date', now)
        .order('sort_order', { ascending: true });

      if (!error && data && data.length > 0) {
        return data;
      }
    }
  } catch (err) {
    console.warn("Supabase slider fetch fallback to local:", err);
  }
  return defaultMobileSliders;
}

function renderMobileSlider(slides) {
  const track = document.getElementById("mobile-slider-track");
  const dotsContainer = document.getElementById("slider-pagination-dots");
  if (!track || !dotsContainer || !slides.length) return;

  track.innerHTML = "";
  dotsContainer.innerHTML = "";

  slides.forEach((slide, idx) => {
    // 1st image eager load, others lazy load (Prompt requirement)
    const loadingStrategy = idx === 0 ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"';

    const slideEl = document.createElement("div");
    slideEl.className = "mobile-slide-item";
    slideEl.innerHTML = `
      <a href="${slide.destination_link || '#'}" title="Slide Banner ${idx + 1}">
        <img src="${slide.image_url}" alt="Hero Banner ${idx + 1}" ${loadingStrategy}>
      </a>
    `;
    track.appendChild(slideEl);

    // Pagination Dot
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `ব্যানার ${toBnNum(idx + 1)}`);
    dot.className = `slider-dot ${idx === 0 ? 'active' : ''}`;
    dot.dataset.index = idx;
    dot.addEventListener("click", () => goToSlide(idx));
    dotsContainer.appendChild(dot);
  });

  currentSlideIndex = 0;
  updateSliderTrackPosition();
}

function updateSliderTrackPosition() {
  const track = document.getElementById("mobile-slider-track");
  const dots = document.querySelectorAll(".slider-dot");
  if (!track) return;

  track.style.transform = `translateX(-${currentSlideIndex * 100}%)`;

  dots.forEach((dot, idx) => {
    if (idx === currentSlideIndex) {
      dot.classList.add("active");
    } else {
      dot.classList.remove("active");
    }
  });
}

function goToSlide(index) {
  if (!sliderItems.length) return;
  currentSlideIndex = (index + sliderItems.length) % sliderItems.length;
  updateSliderTrackPosition();
  resetSliderAutoPlay();
}

function nextSlide() {
  goToSlide(currentSlideIndex + 1);
}

function prevSlide() {
  goToSlide(currentSlideIndex - 1);
}

function startSliderAutoPlay() {
  clearInterval(sliderAutoPlayTimer);
  // Auto-play every 3 seconds (Prompt Requirement)
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  // Do no work while the tab or the home screen is not being looked at
  sliderAutoPlayTimer = setInterval(() => {
    if (!document.hidden && !dashboardView.classList.contains("hidden")) nextSlide();
  }, 3000);
}

function resetSliderAutoPlay() {
  clearInterval(sliderAutoPlayTimer);
  startSliderAutoPlay();
}

function setupSliderTouchControls() {
  const container = document.getElementById("mobile-slider-container");
  if (!container) return;

  container.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  container.addEventListener("touchend", (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSliderSwipe();
  }, { passive: true });
}

function handleSliderSwipe() {
  const diffX = touchEndX - touchStartX;
  // Threshold of 45px for mobile swipe
  if (Math.abs(diffX) > 45) {
    if (diffX < 0) {
      nextSlide(); // Swiped left -> next slide
    } else {
      prevSlide(); // Swiped right -> prev slide
    }
  }
}

// Client-Side Canvas WebP Converter (Max Performance & Image Optimization)
function convertImageToWebP(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0);
        // Convert to WebP format with 0.82 quality
        const webpDataUrl = canvas.toDataURL("image/webp", 0.82);
        resolve(webpDataUrl);
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function setupSliderAdmin() {
  const modal = document.getElementById("slider-admin-modal");
  const closeBtn = document.getElementById("close-slider-admin");
  const form = document.getElementById("slider-admin-form");
  const fileInput = document.getElementById("slider-image-input");
  const previewWrap = document.getElementById("slider-webp-preview");
  const previewImg = document.getElementById("preview-slider-img");
  let convertedWebPUrl = "";

  if (fileInput) {
    fileInput.addEventListener("change", async (e) => {
      const file = e.target.files[0];
      if (file) {
        try {
          convertedWebPUrl = await convertImageToWebP(file);
          if (previewImg && previewWrap) {
            previewImg.src = convertedWebPUrl;
            previewWrap.classList.remove("hidden");
          }
        } catch (err) {
          console.error("WebP conversion error:", err);
        }
      }
    });
  }

  if (closeBtn && modal) {
    closeBtn.addEventListener("click", () => modal.classList.add("hidden"));
  }

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const imageUrl = convertedWebPUrl || document.getElementById("slider-url-input")?.value?.trim();
      const destLink = document.getElementById("slider-dest-input")?.value?.trim() || "#";
      const sortOrder = parseInt(document.getElementById("slider-sort-input")?.value, 10) || 1;
      const endDateVal = document.getElementById("slider-date-input")?.value;
      const isActive = document.getElementById("slider-active-input")?.checked ?? true;

      if (!imageUrl) {
        appAlert("ছবি দেওয়া হয়নি", "একটি ছবি আপলোড করুন অথবা ইমেজ লিঙ্ক দিন।");
        return;
      }

      const newSlide = {
        id: "slide-" + Date.now(),
        image_url: imageUrl,
        destination_link: destLink,
        sort_order: sortOrder,
        is_active: isActive,
        end_date: endDateVal ? new Date(endDateVal).toISOString() : new Date(Date.now() + 30 * 86400000).toISOString()
      };

      // If Supabase is connected, insert directly
      if (typeof supabaseClient !== "undefined" && supabaseClient) {
        try {
          const { error } = await supabaseClient.from("mobile_sliders").insert([newSlide]);
          if (error) console.warn("Supabase insert warning:", error);
        } catch (err) {
          console.warn("DB error:", err);
        }
      }

      // Add to local state and re-render
      sliderItems.push(newSlide);
      sliderItems.sort((a, b) => (a.sort_order || 1) - (b.sort_order || 1));
      renderMobileSlider(sliderItems);

      if (modal) modal.classList.add("hidden");
      showToast("মোবাইল স্লাইডার যুক্ত হয়েছে", "success");
    });
  }
}

// Global hook to open slider manager
window.openSliderAdminModal = function() {
  const modal = document.getElementById("slider-admin-modal");
  if (modal) modal.classList.remove("hidden");
};

// ==============================================================================
// TELCO-INSPIRED MODERN HOME SCREEN LOGIC
// Tabs, Search Bar, Shortcuts, Promo Strip, What's New & All Features Modal
// ==============================================================================
function initTelcoHomeScreen() {
  // 1. Stream folder tabs on Main Card
  const folderTabs = document.querySelectorAll(".folder-tab");
  folderTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      folderTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      const streamId = tab.dataset.stream;
      if (streamId) {
        currentStreamId = streamId;
        localStorage.setItem("conceptmcq_stream", currentStreamId);
        renderTargetUI();
      }
    });
  });

  // 2. Header Search Input Filter
  const headerSearchInput = document.getElementById("header-search-input");
  if (headerSearchInput) {
    headerSearchInput.addEventListener("input", (e) => {
      const query = e.target.value.toLowerCase().trim();
      document.querySelectorAll(".subject-shortcut").forEach(item => {
        const name = item.querySelector(".shortcut-name")?.textContent.toLowerCase() || "";
        const tag = item.querySelector(".shortcut-tag")?.textContent.toLowerCase() || "";
        if (!query || name.includes(query) || tag.includes(query)) {
          item.style.display = "flex";
        } else {
          item.style.display = "none";
        }
      });
      document.querySelectorAll(".subject-card").forEach(card => {
        const subName = card.dataset.name?.toLowerCase() || "";
        if (!query || subName.includes(query)) {
          card.style.display = "flex";
        } else {
          card.style.display = "none";
        }
      });
    });
  }

  // 3. Homepage rows
  const onClick = (id, fn) => document.getElementById(id)?.addEventListener("click", fn);
  onClick("home-vocab-tile", () => navigateTo("/vocabulary"));
  onClick("home-test-live", () => startLiveExamBtn.click());

  const questionCount = document.getElementById("exam-question-count");
  if (questionCount) questionCount.textContent = toBnNum(unitQuestionTotal());

  // 8. All Features Modal / Drawer
  const openAllFeaturesBtn = document.getElementById("open-all-features-btn");
  const allFeaturesModal = document.getElementById("all-features-modal-backdrop");
  const closeAllFeaturesModal = document.getElementById("close-all-features-modal");

  function openFeaturesModal() {
    if (allFeaturesModal) allFeaturesModal.classList.remove("hidden");
  }
  function closeFeaturesModal() {
    if (allFeaturesModal) allFeaturesModal.classList.add("hidden");
  }

  if (openAllFeaturesBtn) openAllFeaturesBtn.addEventListener("click", openFeaturesModal);
  if (closeAllFeaturesModal) closeAllFeaturesModal.addEventListener("click", closeFeaturesModal);
  if (allFeaturesModal) {
    allFeaturesModal.addEventListener("click", (e) => {
      if (e.target === allFeaturesModal) closeFeaturesModal();
    });
  }

  // Quick chips inside All Features Modal
  document.querySelectorAll(".features-quick-chips .f-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      closeFeaturesModal();
      const action = chip.dataset.action;
      if (action === "live-test" && startLiveExamBtn) startLiveExamBtn.click();
      else if (action === "mistake-bank") handleMistakeBankTrigger();
      else if (action === "bookmarks") handleBookmarksTrigger();
      else if (action === "rapid-quiz") handleRapidQuizTrigger();
      else if (action === "target-switch" && targetSwitcherBtn) targetSwitcherBtn.click();
    });
  });

  // Categorized Items inside All Features Modal
  const fLiveExam = document.getElementById("f-item-live-exam");
  if (fLiveExam) {
    fLiveExam.addEventListener("click", () => {
      closeFeaturesModal();
      if (startLiveExamBtn) startLiveExamBtn.click();
    });
  }
  const fCustomExam = document.getElementById("f-item-custom-exam");
  if (fCustomExam) {
    fCustomExam.addEventListener("click", () => {
      closeFeaturesModal();
      openCustomQuizModal();
    });
  }
  const fRapidQuiz = document.getElementById("f-item-rapid-quiz");
  if (fRapidQuiz) {
    fRapidQuiz.addEventListener("click", () => {
      closeFeaturesModal();
      handleRapidQuizTrigger();
    });
  }
  const fMistakeBank = document.getElementById("f-item-mistake-bank");
  if (fMistakeBank) {
    fMistakeBank.addEventListener("click", () => {
      closeFeaturesModal();
      handleMistakeBankTrigger();
    });
  }
  const fBookmarks = document.getElementById("f-item-bookmarks");
  if (fBookmarks) {
    fBookmarks.addEventListener("click", () => {
      closeFeaturesModal();
      handleBookmarksTrigger();
    });
  }
  const fTargetSwitch = document.getElementById("f-item-target-switch");
  if (fTargetSwitch && targetSwitcherBtn) {
    fTargetSwitch.addEventListener("click", () => {
      closeFeaturesModal();
      targetSwitcherBtn.click();
    });
  }
  // Feature Search inside All Features Modal
  const featuresSearchInput = document.getElementById("features-search-input");
  if (featuresSearchInput) {
    featuresSearchInput.addEventListener("input", (e) => {
      const q = e.target.value.toLowerCase().trim();
      document.querySelectorAll(".feature-row-item").forEach(item => {
        const text = item.textContent.toLowerCase();
        item.style.display = (!q || text.includes(q)) ? "flex" : "none";
      });
    });
  }
}



