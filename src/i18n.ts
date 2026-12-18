// UI copy per language. Mongolian is the source; English mirrors its shape (typed against it).
// The home page is "/" (mn) and "/en" (en). Legal pages (/terms, /privacy) are Mongolian only.

export type Lang = "mn" | "en";

export const langs: Lang[] = ["mn", "en"];
export const homePath: Record<Lang, string> = { mn: "/", en: "/en" };

// build.format "file" renders /en as en.html, so accept "/en", "/en/…" and "/en.html"
export const langOf = (url: URL): Lang =>
  /^\/en(\/|\.html$|$)/.test(url.pathname) ? "en" : "mn";

const mn = {
  meta: {
    title: "FinUp — Санхүүдээ үсрэлт хийе",
    description:
      "Хуучин хэмнэлдээ баригдалгүйгээр хүссэн оргил, шинэ боломж өөд зоригтой үсрээрэй. FinUp — богино болон урт хугацаат дижитал зээл.",
    ogLocale: "mn_MN",
    locality: "Улаанбаатар",
  },
  nav: {
    links: {
      products: "Бүтээгдэхүүн",
      features: "Давуу тал",
      calc: "Тооцоолуур",
      faq: "Асуулт",
      guide: "Заавар",
    },
    download: "Апп татах",
    // the switch shows the *other* language
    switchShort: "EN",
    switchLabel: "Switch to English",
  },
  stores: { ios: "App Store-с татах", android: "Play Store-с татах" },
  hero: {
    lines: ["Санхүүдээ", "үсрэлт", "хийе"] as [string, string, string],
    lead: "Хуучин хэмнэлдээ баригдалгүйгээр ",
    leadStrong: "хүссэн оргил, шинэ боломж өөд зоригтой үсрээрэй.",
    loginAlt: "FinUp нэвтрэх дэлгэц",
    homeAlt: "FinUp нүүр дэлгэц — тооцсон зээлийн дүн 15,000,000₮",
    verified: "ДАН баталгаажлаа",
    verifiedSub: "Иргэний үнэмлэх · Гарын үсэг",
    calculated: "Зээлийн дүн тооцогдлоо",
  },
  marquee: {
    items: [
      "Хурдан шийдэл",
      "Барьцаагүй боломж",
      "Ухаалаг төлөвлөлт",
      "Найдвартай хамгаалалт",
      "Богино хугацаат зээл",
      "Урт хугацаат зээл",
    ],
    words: ["Санхүүдээ", "үсрэлт", "хийе"],
  },
  product: {
    names: { short: "Богино хугацаат зээл", long: "Урт хугацаат зээл" },
    // calculator tabs: the suffix is hidden on narrow screens
    tabs: { short: "Богино хугацаат", long: "Урт хугацаат" },
    tabSuffix: " зээл",
    month: "сар",
    months: "сар",
  },
  products: {
    eyebrow: "Бүтээгдэхүүн",
    title: ["ЗОРИЛГОДОО ТОХИРСОН", "ҮСРЭЛТЭЭ ХИЙ"],
    lead: "Богино болон урт хугацаат зээлийн нөхцөлийг харьцуулж, өөрт тохирохыг нь сонгоорой.",
    tags: ["Хурдан шийдэл", "Их дүн, урт хугацаа"],
    max: "Дээд хэмжээ",
    rows: { amount: "Хэмжээ", term: "Хугацаа", rate: "Хүү", fee: "Шимтгэл" },
    cta: "Тооцоолох",
  },
  features: {
    eyebrow: "Давуу тал",
    title: ["Яагаад FinUp", "гэж?"],
    lead: "Санхүүгийн шийдвэрээ хурдан, ил тод, аюулгүй гаргахад тань FinUp хамт байна.",
    cta: "Тооцоолж үзэх",
    items: [
      {
        title: "Хурдан шийдэл",
        tagline: "Цаг алдалгүй үсэр",
        text: "Хүсэлтээ апп-аасаа хэдхэн алхмаар илгээж, шийдвэрээ шуурхай аваарай.",
      },
      {
        title: "Барьцаагүй боломж",
        tagline: "Хязгаарыг дав",
        text: "Барьцаа хөрөнгө шаардахгүй — гар утсаараа л зээлээ аваарай.",
      },
      {
        title: "Ухаалаг төлөвлөлт",
        tagline: "Санхүүгээ ухаалаг удирд",
        text: "Хүү, шимтгэл, сар бүрийн төлөлтөө урьдчилан харж төлөвлөөрөй.",
      },
      {
        title: "Найдвартай хамгаалалт",
        tagline: "Сонголтоо итгэлтэй хий",
        text: "Таны хувийн мэдээлэл болон гүйлгээний аюулгүй байдал найдвартай хамгаалагдана.",
      },
    ],
  },
  calc: {
    eyebrow: "Зээлийн тооцоолуур",
    title: "Төлөвлө Тэмүүл",
    lead: "Төлөх дүнгээ урьдчилан тооцож санхүүгээ төлөвлөөрөй.",
    amount: "Зээлийн хэмжээ",
    term: "Хугацаа (сараар)",
    rate: "Хүү (сараар)",
    monthly: "Сард төлөх дүн",
    rAmount: "Зээлийн дүн",
    rTerm: "Хугацаа",
    rRate: "Хүү (сараар)",
    cta: "Зээл авах",
    note: "* Тэнцүү төлөлтөөр тооцсон урьдчилсан дүн. Эцсийн нөхцөл таны зээлийн эрхээс хамаарна.",
  },
  faq: {
    eyebrow: "Түгээмэл асуулт",
    title: ["Танд асуулт", "байна уу?"],
    lead: "Хариултаа олохгүй бол бидэнтэй холбогдоорой.",
    // Answers 1–5 are from FinUp; 6–7 are drafts still to be confirmed.
    items: [
      {
        q: "Зээл авахад ямар шаардлага тавигддаг вэ?",
        a: "Та сүүлийн 6 сарын хугацаанд НДШ төлсөн байх бөгөөд өр орлогын харьцаа (ӨОХ) 55%, 45% байх хэрэгтэй шүү.",
      },
      {
        q: "Зээлийн тодорхойлолт хэрхэн авах вэ?",
        a: "FinUp аппликейшны “Тохиргоо” цэсийн “Тодорхойлолт” авах хэсгээс авна.",
      },
      {
        q: "Эргэн төлөлтөө хэрхэн хийх вэ?",
        a: "FinUp аппликейшны “Миний зээл” цэсээс төлөлт хийх зээлээ сонгон, өөрийн ашигладаг банкны аппликейшнаар дамжуулж төлөх боломжтой.",
      },
      {
        q: "Зээлээ сунгах боломжтой юу?",
        a: "Зээлээ нийт 3 удаа сунгах боломжтой бөгөөд нэг удаагийн сунгалт нь 1 сараар сунгагдана.",
      },
      {
        q: "Хугацаанаасаа өмнө зээлээ бүрэн хааж болох уу?",
        a: "Боломжтой шүү.",
      },
      {
        q: "Зээлийн эрхээ хэрхэн тооцоолуулах вэ?",
        a: "Баталгаажуулалтаа хийсний дараа нүүр хуудасны “Зээлийн дүн тооцох” товчийг дарахад танд олгох боломжит зээлийн дүн тооцогдоно.",
      },
      {
        q: "Зээлийн эрхээ хэрхэн нэмэгдүүлэх вэ?",
        a: "Зээлээ хугацаанд нь төлж, эерэг зээлийн түүх бүрдүүлэх нь зээлийн эрх нэмэгдэхэд нөлөөлнө.",
      },
    ],
  },
  guide: {
    eyebrow: "Апп ашиглах заавар",
    title: "Дөрөвхөн алхам",
    lead: "Салбар руу явах, цаас бөглөх шаардлагагүй. Бүгд таны гар утсанд.",
    video: "YouTube-ээс видео заавар үзэх",
    steps: [
      {
        title: "Нэвтрэх",
        text: "Утасны дугаар болон нууц үг эсвэл Face ID-аар нэвтэрнэ.",
        alt: "Нэвтрэх дэлгэц",
      },
      {
        title: "Баталгаажуулах",
        text: "Иргэний үнэмлэх, ДАН болон гарын үсгээ баталгаажуулна.",
        alt: "Баталгаажуулалтын дэлгэц",
      },
      {
        title: "Боломжит дүнгээ тооцоол",
        text: "Нэг товшилтоор танд олгох санхүүжилтын дүнг тооцно.",
        alt: "Зээлийн дүн тооцох дэлгэц",
      },
      {
        title: "Хүсэлтээ илгээ",
        text: "Тооцсон дүнгээс сонгож, санхүүжилтээ шууд аваарай.",
        alt: "Урт хугацаат зээлийн танилцуулга дэлгэц",
      },
    ],
  },
  footer: {
    tagline: "Санхүүдээ үсрэлт хийе",
    toTop: "FinUp — дээш буцах",
    toTopCursor: "Дээш ↑",
    copyright: "Си И Си Инвестмент ББСБ © 2026. Бүх эрх хуулиар хамгаалагдсан",
    terms: "Үйлчилгээний нөхцөл",
    privacy: "Нууцлалын бодлого",
    address:
      "Улаанбаатар хот, Хан-Уул дүүрэг, 18-р хороо, Их Монгол Улс гудамж, Моннис Бьюлдинг, 3 давхарт",
  },
};

export type Dict = typeof mn;

const en: Dict = {
  meta: {
    title: "FinUp — Take a leap in your finances",
    description:
      "Break free from your old pace and leap boldly toward the heights and new opportunities you want. FinUp — short- and long-term digital loans.",
    ogLocale: "en_US",
    locality: "Ulaanbaatar",
  },
  nav: {
    links: {
      products: "Products",
      features: "Benefits",
      calc: "Calculator",
      faq: "FAQ",
      guide: "Guide",
    },
    download: "Get the app",
    switchShort: "MN",
    switchLabel: "Монгол хэл рүү шилжих",
  },
  stores: {
    ios: "Download on the App Store",
    android: "Get it on Google Play",
  },
  hero: {
    lines: ["Take the", "leap", "with FinUp"],
    lead: "Break free from your old pace — ",
    leadStrong:
      "leap boldly toward the heights and new opportunities you want.",
    loginAlt: "FinUp sign-in screen",
    homeAlt: "FinUp home screen — calculated loan amount 15,000,000₮",
    verified: "Verified with DAN",
    verifiedSub: "ID card · Signature",
    calculated: "Loan amount calculated",
  },
  marquee: {
    items: [
      "Fast decisions",
      "No collateral",
      "Smart planning",
      "Secure protection",
      "Short-term loan",
      "Long-term loan",
    ],
    words: ["Take", "the", "leap"],
  },
  product: {
    names: { short: "Short-term loan", long: "Long-term loan" },
    tabs: { short: "Short-term", long: "Long-term" },
    tabSuffix: " loan",
    month: "month",
    months: "months",
  },
  products: {
    eyebrow: "Products",
    title: ["THE LEAP THAT FITS", "YOUR GOALS"],
    lead: "Compare the terms of our short- and long-term loans and pick the one that suits you.",
    tags: ["Fast decision", "Bigger amount, longer term"],
    max: "Up to",
    rows: { amount: "Amount", term: "Term", rate: "Interest", fee: "Fee" },
    cta: "Calculate",
  },
  features: {
    eyebrow: "Benefits",
    title: ["Why", "FinUp?"],
    lead: "FinUp is with you to make financial decisions quickly, transparently and securely.",
    cta: "Try the calculator",
    items: [
      {
        title: "Fast decisions",
        tagline: "Leap without delay",
        text: "Send your request in a few steps from the app and get a decision fast.",
      },
      {
        title: "No collateral",
        tagline: "Go beyond limits",
        text: "No collateral required — get your loan right from your phone.",
      },
      {
        title: "Smart planning",
        tagline: "Manage your money wisely",
        text: "See your interest, fees and monthly payments up front and plan ahead.",
      },
      {
        title: "Secure protection",
        tagline: "Choose with confidence",
        text: "Your personal data and transactions are kept safe and secure.",
      },
    ],
  },
  calc: {
    eyebrow: "Loan calculator",
    title: "Plan. Aspire.",
    lead: "Estimate your payments in advance and plan your finances.",
    amount: "Loan amount",
    term: "Term (months)",
    rate: "Interest (monthly)",
    monthly: "Monthly payment",
    rAmount: "Loan amount",
    rTerm: "Term",
    rRate: "Interest (monthly)",
    cta: "Get a loan",
    note: "* Estimate based on equal monthly payments. Final terms depend on your credit limit.",
  },
  faq: {
    eyebrow: "FAQ",
    title: ["Got a", "question?"],
    lead: "Can't find your answer? Get in touch with us.",
    items: [
      {
        q: "What are the requirements for a loan?",
        a: "You need to have paid social insurance contributions for the last 6 months, with a debt-to-income ratio (DTI) of 55% or 45%.",
      },
      {
        q: "How do I get a loan statement?",
        a: "Open the “Settings” menu in the FinUp app and go to “Statement”.",
      },
      {
        q: "How do I make a repayment?",
        a: "In the FinUp app, choose the loan you want to pay under “My loans” and pay through your own bank’s app.",
      },
      {
        q: "Can I extend my loan?",
        a: "Yes, up to 3 times in total, each extension adding 1 month.",
      },
      { q: "Can I pay off my loan early?", a: "Yes, you can." },
      {
        q: "How do I find out my credit limit?",
        a: "Once you have verified your identity, tap “Calculate loan amount” on the home screen to see how much you can borrow.",
      },
      {
        q: "How can I increase my credit limit?",
        a: "Repaying on time and building a positive credit history helps increase your limit.",
      },
    ],
  },
  guide: {
    eyebrow: "How to use the app",
    title: "Just four steps",
    lead: "No branch visits, no paperwork. Everything is on your phone.",
    video: "Watch the video guide on YouTube",
    steps: [
      {
        title: "Sign in",
        text: "Sign in with your phone number and password, or with Face ID.",
        alt: "Sign-in screen",
      },
      {
        title: "Verify",
        text: "Verify your ID card, DAN account and signature.",
        alt: "Verification screen",
      },
      {
        title: "Calculate your amount",
        text: "See how much financing you can get in a single tap.",
        alt: "Loan amount calculation screen",
      },
      {
        title: "Send your request",
        text: "Choose from the calculated amount and get your funds right away.",
        alt: "Long-term loan overview screen",
      },
    ],
  },
  footer: {
    tagline: "Take a leap in your finances",
    toTop: "FinUp — back to top",
    toTopCursor: "Top ↑",
    copyright: "CEC Investment NBFI  © 2026. All rights reserved",
    terms: "Terms of Service (MN)",
    privacy: "Privacy Policy (MN)",
    address:
      "3rd floor, Monnis Building, Ikh Mongol Uls Street, 18th khoroo, Khan-Uul district, Ulaanbaatar",
  },
};

export const dicts: Record<Lang, Dict> = { mn, en };

export const useT = (url: URL) => {
  const lang = langOf(url);
  return { lang, t: dicts[lang] };
};
