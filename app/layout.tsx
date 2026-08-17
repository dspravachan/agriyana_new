import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import IntroWrapper from "@/components/ui/IntroWrapper";
import { SITE_NAME, SITE_DESCRIPTION, SITE_URL } from "@/constants";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — India's Premier Agri Tourism & Agricultural Services`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "agri tourism India",
    "organic farming",
    "farm experiences",
    "agricultural services",
    "rural tourism",
    "farm development",
    "agriyana",
    "Karnataka agri tourism",
    "Mysuru farm stays",
  ],
  authors: [{ name: "Agriyana" }],
  creator: "Agriyana",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — India's Premier Agri Tourism & Agricultural Services`,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: `${SITE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Agriyana — Premium Indian Agri Tourism",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@agriyana",
    creator: "@agriyana",
    title: `${SITE_NAME} — India's Premier Agri Tourism`,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  verification: {
    google: "drKZ28_qhxFn5JJ8Vl-TX5eooLTzHwemoTC6if-BNlo",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} h-full`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col antialiased" suppressHydrationWarning>
        <IntroWrapper>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </IntroWrapper>
      </body>
    </html>
  );
}
