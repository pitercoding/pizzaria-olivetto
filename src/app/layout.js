import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import {
  OG_IMAGE,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Pizzaria Olivetto | Pizza artesanal no Rio de Janeiro",
    template: "%s | Pizzaria Olivetto",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "pizzaria no Rio de Janeiro",
    "pizza artesanal RJ",
    "forno a lenha Rio de Janeiro",
    "restaurante italiano RJ",
    "melhor pizza do Rio",
    "reservar mesa pizzaria",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  // Defaults for the home page. Other pages set their own canonical and
  // Open Graph data with pageMetadata() from src/lib/seo.js.
  openGraph: {
    title: "Pizzaria Olivetto | Pizza artesanal no Rio de Janeiro",
    description:
      "Descubra a verdadeira pizza italiana na Pizzaria Olivetto. Forno a lenha, ingredientes frescos e um ambiente acolhedor no coração do Rio.",
    url: "/",
    siteName: SITE_NAME,
    images: [OG_IMAGE],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pizzaria Olivetto | Pizza artesanal no Rio de Janeiro",
    description:
      "Um pedaço da Itália no centro do Rio de Janeiro. Experimente nossas pizzas artesanais no forno a lenha.",
    creator: "@pizzariaolivetto",
    images: [OG_IMAGE.url],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}