import type { Metadata } from "next";
import { Space_Grotesk, Inter, Vazirmatn } from "next/font/google";
import "./globals.css";
import { LenisProvider } from "@/components/layout/LenisProvider";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { BackgroundWrapper } from "@/components/layout/BackgroundWrapper";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const vazirmatn = Vazirmatn({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-vazirmatn",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Abdul Qadeer Hazem | Full-Stack Developer & UI/UX Designer",
  description:
    "Computer science student and full-stack developer who builds premium, conversion-focused web experiences for international clients — blending technical engineering with real design sensibility.",
  keywords: [
    "Abdul Qadeer Hazem",
    "Full Stack Developer",
    "UI/UX Designer",
    "Frontend Developer",
    "Web Developer Pakistan",
    "Freelance Web Developer",
    "React Developer",
    "Next.js Developer",
    "Islamabad Developer",
    "NEXO Online Consultancy",
  ],
  authors: [{ name: "Abdul Qadeer Hazem" }],
  creator: "Abdul Qadeer Hazem",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://portfolioqadeer.netlify.app",
    title: "Abdul Qadeer Hazem | Full-Stack Developer & UI/UX Designer",
    description:
      "Premium web experiences built with engineering precision and design sensibility. Available for freelance projects worldwide.",
    siteName: "AQ. Hazem Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abdul Qadeer Hazem | Full-Stack Developer & UI/UX Designer",
    description:
      "Premium web experiences built with engineering precision and design sensibility.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Abdul Qadeer Hazem",
  url: "https://portfolioqadeer.netlify.app",
  jobTitle: "Full-Stack Developer & UI/UX Designer",
  description:
    "Computer science student and full-stack developer building premium web experiences for international clients.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Islamabad",
    addressCountry: "PK",
  },
  sameAs: [
    "https://linkedin.com/in/qadeer-hazem",
    "https://github.com/Hazem347",
    "https://www.fiverr.com/sellers/qadeer_hazem",
  ],
  email: "qadeerhazem@gmail.com",
  telephone: "+923290335528",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${vazirmatn.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <meta name="theme-color" content="#07070F" />
      </head>
      <body className="text-[#F5F6FA] font-body antialiased overflow-x-hidden noise">
        <LenisProvider>
          <BackgroundWrapper />
          <CustomCursor />
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
