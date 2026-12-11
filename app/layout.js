import { Archivo, Playfair } from "next/font/google";
import "./globals.css";
import { Chrome } from "./chrome";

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

const description =
  "Knowledge Okhakumhe — backend-focused full-stack engineer who helps startups and agencies build, integrate and scale software, including AI features. Paid pilots and monthly retainers, worldwide.";

export const metadata = {
  title: {
    default: "Knowledge Okhakumhe | Backend & AI Development Partner",
    template: "%s | Knowledge Okhakumhe",
  },
  description,
  keywords: [
    "Knowledge Okhakumhe",
    "freelance backend engineer",
    "NestJS developer",
    "AI integration",
    "white-label development",
    "AI infrastructure engineer",
    "backend engineer",
    "TypeScript",
    "NestJS",
    "Next.js",
    "PostgreSQL",
    "Model Context Protocol",
    "RAG",
    "pgvector",
    "full-stack engineer",
  ],
  publisher: "Knowledge Okhakumhe",
  authors: [
    { name: "Knowledge Okhakumhe", url: "https://knowledgejo.vercel.app/" },
  ],
  metadataBase: new URL("https://knowledgejo.vercel.app/"),
  openGraph: {
    title: "Knowledge Okhakumhe | Backend & AI Development Partner",
    description,
    url: "https://knowledgejo.vercel.app/",
    siteName: "Knowledge Okhakumhe",
    images: [{ url: "/thumbnail.png", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Knowledge Okhakumhe | Backend & AI Development Partner",
    description,
    creator: "@Knowledge_JO",
    images: ["/thumbnail.png"],
  },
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
