import type { Metadata } from "next";
import { Fira_Code, Geist, Playfair_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SITE_CONFIG } from "@/data/portfolioData";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const firaCode = Fira_Code({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || SITE_CONFIG.siteUrl),
  title: {
    default: "Mann's Portfolio",
    template: "%s | Mann's Portfolio",
  },
  description:
    "Mann Rana's personal developer portfolio showcasing software engineering projects, skills, and articles.",
  keywords: [
    "Mann Rana",
    "Software Engineer",
    "Web Developer",
    "Portfolio",
    "Projects",
    "Articles",
    "Chokho AI",
  ],
  icons: {
    icon: "/assets/images/profile_logo.png",
  },
  openGraph: {
    title: "Mann's Portfolio",
    description:
      "Mann Rana's personal developer portfolio showcasing software engineering projects, skills, and articles.",
    url: SITE_CONFIG.siteUrl,
    siteName: "Mann's Portfolio",
    type: "website",
    images: ["/assets/images/profile_logo.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mann's Portfolio",
    description:
      "Mann Rana's personal developer portfolio showcasing software engineering projects, skills, and articles.",
    images: ["/assets/images/profile_logo.png"],
  },
};

const themeInitScript = `
(function() {
  try {
    var savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geistSans.variable} ${firaCode.variable} ${playfair.variable}`}
    >
      <head>
        <meta
          name="google-site-verification"
          content="tgwGZ_5iS0PcIQSbeXl6drrv7AQLecfWsyRrHJIMiBc"
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
