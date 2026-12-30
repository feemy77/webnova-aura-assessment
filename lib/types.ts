export interface Service { id: string; title: string; summary: string; deliverables: string; icon: string; visible: boolean; }
export interface PortfolioItem { id: string; title: string; category: string; description: string; gradient: string; visible: boolean; }
export interface Faq { id: string; question: string; answer: string; visible: boolean; }
export interface SiteContent {
  siteName: string; tagline: string; logoText: string; primaryColor: string; accentColor: string;
  heroHeadline: string; heroSubtext: string; heroCta: string; heroSecondaryCta: string;
  homeIntroTitle: string; homeIntro: string;
  aboutTitle: string; aboutBody: string; aboutApproach: string;
  processIntro: string;
  footerText: string;
  email: string; phone: string; whatsapp: string; location: string;
  facebook: string; instagram: string; linkedin: string;
  seoTitle: string; seoDescription: string; ogTitle: string; indexing: boolean;
  services: Service[]; portfolio: PortfolioItem[]; faqs: Faq[];
}
export type EnquiryStatus = "new" | "in-progress" | "closed";
export interface Enquiry {
  id: string; name: string; email: string; phone: string; service: string;
  budget: string; message: string; status: EnquiryStatus; createdAt: string; source: "local" | "supabase";
}
