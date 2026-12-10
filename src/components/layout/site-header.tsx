
import { MessageCircle } from "lucide-react";
import { BrandLogo } from "./brand-logo";

const whatsappUrl =
  "https://wa.me/5581998560169?text=Olá! Gostaria de conhecer os produtos da Mariá.";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-content">
        <BrandLogo />

        <nav className="header-nav" aria-label="Main navigation">
          <a href="/">Início</a>
          <a href="/#colecao">Coleção</a>
          <a href="/#sobre">Sobre a Mariá</a>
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
