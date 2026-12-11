import { Archivo, Playfair } from "next/font/google";
import "./globals.css";
import { Chrome } from "./chrome";
import { SITE_NAME, SITE_URL } from "@/utils/seo";

// Both are variable fonts: Archivo uses its width axis (headlines at 72),
// Playfair its width and optical size axes (light display words at 120).
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const playfair = Playfair({
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  variable: "--font-playfair",
  display: "swap",
});

/**
 * Runs before first paint: marks that JavaScript is on (so reveal targets can
 * start hidden) and, for reduced motion, shows everything straight away.
 */
const bootScript = `(function(d){d.classList.add("js");try{if(matchMedia("(prefers-reduced-motion: reduce)").matches){d.setAttribute("data-reveal-all","");d.setAttribute("data-page-ready","")}}catch(e){}setTimeout(function(){d.setAttribute("data-reveal-all","")},4000)})(document.documentElement);`;

const title = "Knowledge Okhakumhe | Backend & AI Development Partner";

const description =
  "Backend and AI engineer in Lagos helping startups and agencies worldwide ship APIs, payments and AI features. Start with a paid pilot, then a monthly retainer.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: "%s | Knowledge Okhakumhe",
  },
  description,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@Knowledge_JO",
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.ico" },
};

export const viewport = {
  themeColor: "#f5f2ec",
  colorScheme: "light",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${playfair.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <Chrome>{children}</Chrome>
      </body>
    </html>
  );
}
