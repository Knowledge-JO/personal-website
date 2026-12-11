import { Orbitron, Rajdhani, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Chrome } from "./chrome";

// Only the weights the design actually renders are requested. Every
// `font-display` element in the app carries `font-bold` (700) or
// `font-black` (900); Rajdhani and JetBrains Mono are never given a weight
// class, so they only ever render at 400.
const display = Orbitron({
  subsets: ["latin"],
  weight: ["700", "900"],
  variable: "--font-display",
  display: "swap",
});

const body = Rajdhani({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-mono",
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
  themeColor: "#03040a",
  colorScheme: "dark",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <body className="font-sans antialiased">
        <Chrome>{children}</Chrome>
      </body>
    </html>
  );
}
