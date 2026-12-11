
import { MessageCircle } from "lucide-react";
import { BrandLogo } from "./brand-logo";
import { CurrentYear } from "./current-year";

const whatsappUrl = "https://wa.me/5581998560169";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-content">
          <div>
            <BrandLogo />

            <p className="footer-description">
              Moda versátil para mulheres que gostam de
              se sentir bonitas e confortáveis em qualquer
              ocasião.
            </p>
          </div>

          <div>
            <h3>Entre em contato</h3>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <MessageCircle size={18} />
              WhatsApp
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          © <CurrentYear /> Mariá.
          Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}
