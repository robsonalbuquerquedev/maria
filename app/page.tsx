
import { Heart, Leaf, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

export default function HomePage() {
  return (
    <>
      <SiteHeader />

      <main>
        <section className="hero">
          <div className="container hero-content">
            <span className="hero-eyebrow">
              Moda feminina • Mariá
            </span>

            <h1 className="hero-title">
              Mariá
            </h1>

            <p className="hero-description">
              Moda versátil para mulheres que gostam
              de se sentir bonitas e confortáveis em
              qualquer ocasião.

              Encontre peças que combinam com você,
              com sua rotina e com seu estilo.
            </p>

            <div className="hero-actions">
              <a
                href="#colecao"
                className="whatsapp-button"
              >
                Conheça nossa coleção
              </a>
            </div>
          </div>
        </section>

        <section
          id="colecao"
          className="section"
        >
          <div className="container">
            <div className="section-heading">
              <span className="hero-eyebrow">
                Encontre seu estilo
              </span>

              <h2>Nossa essência</h2>

              <p>
                Peças pensadas para acompanhar você
                em todos os momentos.
              </p>
            </div>

            <div className="brand-values">
              <article className="value-card">
                <Heart
                  size={30}
                  color="#E6A0B5"
                  strokeWidth={1.4}
                />

                <h3>Feminilidade</h3>

                <p>
                  Beleza e delicadeza em peças que
                  valorizam seu estilo.
                </p>
              </article>

              <article className="value-card">
                <Leaf
                  size={30}
                  color="#E6A0B5"
                  strokeWidth={1.4}
                />

                <h3>Leveza</h3>

                <p>
                  Conforto e praticidade para acompanhar
                  sua rotina.
                </p>
              </article>

              <article className="value-card">
                <Sparkles
                  size={30}
                  color="#E6A0B5"
                  strokeWidth={1.4}
                />

                <h3>Versatilidade</h3>

                <p>
                  Modelos modernos e fáceis de combinar
                  em diferentes ocasiões.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section
          id="sobre"
          className="section"
          style={{ background: "#FFF8FA" }}
        >
          <div className="container section-heading">
            <h2>Vista-se de você.</h2>

            <p>
              Mariá: beleza, conforto e autenticidade
              em cada detalhe.
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
