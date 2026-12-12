import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = "https://manjaapsingh.com";
const SITE_TITLE = "Manjaap Singh — Python Intern, UI/UX & Modern Web Developer";
const SITE_DESCRIPTION =
  "Portfolio of Manjaap Singh — Python Developer Intern at Suvrin Technologies, Freelance UI/UX Designer, Modern Website & SEO Developer, Software Tester, and Apna College Prime 2.0 AI/ML learner.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | Manjaap Singh",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Manjaap Singh",
    "Python Developer Intern",
    "Suvrin Technologies",
    "UI/UX Developer",
    "Freelance Web Developer",
    "Modern Website Development",
    "Website Testing",
    "Technical SEO",
    "Next.js Portfolio",
    "Apna College Prime 2.0",
    "AI ML Developer",
  ],
  authors: [{ name: "Manjaap Singh", url: SITE_URL }],
  creator: "Manjaap Singh",
  publisher: "Manjaap Singh",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Manjaap Singh Portfolio",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/frames/ezgif-frame-120.jpg",
        width: 1920,
        height: 1080,
        alt: "Manjaap Singh — Python Developer Intern, UI/UX & Modern Web Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/frames/ezgif-frame-120.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Manjaap Singh",
    url: SITE_URL,
    email: "mailto:manjaapsingh0219@gmail.com",
    telephone: "+91-9306695594",
    image: `${SITE_URL}/frames/ezgif-frame-120.jpg`,
    jobTitle: "Python Developer Intern & Freelance UI/UX, Web Developer",
    worksFor: {
      "@type": "Organization",
      name: "Suvrin Technologies",
      url: "https://www.suvrin.com",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kurukshetra",
      addressRegion: "Haryana",
      addressCountry: "IN",
    },
    knowsAbout: [
      "Python",
      "UI/UX Design",
      "Next.js",
      "Modern Web Development",
      "Website Testing",
      "Technical SEO",
      "Machine Learning",
      "Deep Learning",
      "Generative AI",
    ],
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700;12..96,800&family=Cormorant+Garamond:wght@500;600&family=Fraunces:ital,opsz,wght@1,9..144,500;1,9..144,600&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
