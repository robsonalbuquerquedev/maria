
import type { Metadata } from "next";
import "./globals.css";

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
      <body>{children}</body>
    </html>
  );
}
