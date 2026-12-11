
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
  title: {
    default: "Mariá | Moda Feminina",
    template: "%s | Mariá",
  },
  description:
    "Descubra a coleção Mariá. Moda feminina versátil, moderna e confortável.",
  applicationName: "Mariá",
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
