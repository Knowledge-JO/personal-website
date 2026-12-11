import { Inter, Inter_Tight, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Chrome } from "./chrome";

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-inter-tight",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-jetbrains",
  display: "swap",
});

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
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} ${inter.variable} ${jetbrains.variable}`}
    >
      <body>
        <Chrome>{children}</Chrome>
      </body>
    </html>
  );
}
