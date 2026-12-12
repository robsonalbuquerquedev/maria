
import {
  AtSign,
  Code2,
  ExternalLink,
  MessageCircle,
} from "lucide-react";

import { BrandLogo } from "./brand-logo";
import { CurrentYear } from "./current-year";

const storeInstagramUrl = "https://www.instagram.com/usemari.a/";

const developerInstagramUrl =
  "https://www.instagram.com/robson.albuquerque_cm/";

const storeWhatsAppUrl = "https://wa.me/5581998560169";

const developerWhatsAppMessage =
  "Olá, Robson! Conheci seu trabalho pelo catálogo da Mariá e gostaria de conversar sobre a criação de um catálogo para meus produtos.";

const developerWhatsAppUrl = `https://wa.me/5581971168633?text=${encodeURIComponent(
  developerWhatsAppMessage,
)}`;

const portfolioProjects = [
  {
    name: "LearningGuitar",
    url: "https://aprenderviolaoonline.com.br/",
  },
  {
    name: "Cantos JSM",
    url: "https://cantosjsm.com.br/",
  },
  {
    name: "English Study Hub",
    url: "https://englishstudyhub.com.br/",
  },
  {
    name: "Lexara",
    url: "https://www.lexara.com.br/",
  },
  {
    name: "Countries Games",
    url: "https://play.google.com/store/apps/details?id=br.com.englishstudyhub.countriesgame",
  },
];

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

            <h3>Conheça a Mariá</h3>

            <a
              href={storeInstagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <AtSign size={18} />
              Instagram da loja
              <ExternalLink size={14} />
            </a>

            <a
              href={storeWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <MessageCircle size={18} />
              WhatsApp da loja
              <ExternalLink size={14} />
            </a>
          </div>

          <div>
            <h3>Desenvolvido por</h3>

            <p className="footer-description">
              Catálogo desenvolvido por Robson Albuquerque,
              unindo tecnologia e criatividade para valorizar
              negócios e seus produtos.
            </p>

            <a
              href={developerInstagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <AtSign size={18} />
              Instagram do desenvolvedor
              <ExternalLink size={14} />
            </a>

            <a
              href={developerWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <MessageCircle size={18} />
              Crie seu catálogo
              <ExternalLink size={14} />
            </a>
          </div>

          <div>
            <h3>Meu portfólio</h3>

            <ul className="flex flex-col gap-3">
              {portfolioProjects.map((project) => (
                <li key={project.name}>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2"
                  >
                    <Code2 size={16} />
                    {project.name}
                    <ExternalLink size={14} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          © <CurrentYear /> Mariá. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}
