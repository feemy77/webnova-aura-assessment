import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import { Footer, Header } from "@/components/Chrome";
import { defaultContent } from "@/lib/defaults";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://webnova-aura-enterprises.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: defaultContent.seoTitle,
  description: defaultContent.seoDescription,
  openGraph: { title: defaultContent.ogTitle, description: defaultContent.seoDescription, type: "website", url: siteUrl },
  twitter: { card: "summary", title: defaultContent.ogTitle, description: defaultContent.seoDescription },
  icons: { icon: "/favicon.svg" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", name: "Webnova Aura Enterprises", description: "Web-development agency demonstration website.", url: siteUrl },
    { "@type": "WebSite", name: "Webnova Aura Enterprises", url: siteUrl },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <StoreProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}
