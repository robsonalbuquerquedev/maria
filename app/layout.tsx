
import type { Metadata } from "next";
import { Parisienne } from "next/font/google";
import "./globals.css";

const parisienne = Parisienne({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-parisienne",
  display: "swap",
});


export const metadata: Metadata = {
  metadataBase: new URL("https://maria-three-ochre.vercel.app"),

  title: {
    default: "Mariá | Moda Feminina",
    template: "%s | Mariá",
  },

  description:
    "Descubra a coleção Mariá. Moda feminina versátil, moderna e confortável.",

  applicationName: "Mariá",

  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Mariá",
    title: "Mariá | Moda Feminina",
    description:
      "Descubra a coleção Mariá. Moda feminina versátil, moderna e confortável.",
    images: [
      {
        url: "/og-image.png",
        width: 1648,
        height: 928,
        alt: "Mariá - Moda feminina versátil, moderna e confortável.",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Mariá | Moda Feminina",
    description:
      "Descubra a coleção Mariá. Moda feminina versátil, moderna e confortável.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth">
      <body className={parisienne.variable}>
        {children}
      </body>
    </html>
  );
}
