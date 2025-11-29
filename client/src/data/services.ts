export interface ServiceFeature {
  text: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: ServiceFeature[];
  portfolio?: {
    title: string;
    items: string[];
  };
  result?: string;
  highlight?: string;
}

export const SERVICES: Service[] = [
  {
    id: "web-design",
    title: "تصميم وتطوير مواقع احترافية",
    description: "أصمم وأطور مواقع ويب احترافية تعكس هويتك وتحقق أهدافك بأسلوب عصري وفخم.",
    icon: "fas fa-globe",
    features: [
      { text: "تصميم أنيق وعصري متكامل" },
      { text: "متجاوب 100٪ مع جميع الشاشات" },
      { text: "تحميل سريع وتجربة مستخدم سلسة" },
      { text: "دعم كامل للغتين (العربية والإنجليزية)" },
      { text: "صفحات منظمة وجذابة" },
      { text: "حماية عالية وسيو (SEO) احترافي" },
    ],
  },
  {
    id: "maintenance",
    title: "إعادة تصميم وصيانة المواقع",
    description: "أساعدك في تحديث موقعك القديم وإضافة ميزات جديدة أو صيانته بشكل منتظم.",
    icon: "fas fa-tools",
    features: [
      { text: "تحديث التصاميم القديمة" },
      { text: "إضافة ميزات وفيتشرات جديدة" },
      { text: "إصلاح الأخطاء والمشاكل" },
      { text: "دعم وصيانة شهرية" },
      { text: "تحسين الأداء والسيو" },
    ],
  },
];

export const NAV_LINKS = [
  { href: "#home", label: "الرئيسية", icon: "fas fa-home", key: "home" },
  { href: "#services", label: "خدماتي", icon: "fas fa-cogs", key: "services" },
  { href: "#projects", label: "مشاريعي", icon: "fas fa-laptop-code", key: "projects" },
  { href: "#about", label: "من أنا", icon: "fas fa-user", key: "about" },
  { href: "#contact", label: "تواصل معي", icon: "fas fa-paper-plane", key: "contact" },
];
