
import { MessageCircle } from "lucide-react";
import { BrandLogo } from "./brand-logo";
import Link from "next/link";

const whatsappUrl =
  "https://wa.me/5581998560169?text=Olá! Gostaria de conhecer os produtos da Mariá.";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-content">
        <BrandLogo />

        <nav className="header-nav" aria-label="Main navigation">
          <Link href="/">Início</Link>
          <Link href="/produtos">Produtos</Link>
          <Link href="/#sobre">Sobre</Link>
        </nav>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-button"
        >
          <MessageCircle size={17} />
          Fale conosco
        </a>
      </div>
    </header>
  );
}
