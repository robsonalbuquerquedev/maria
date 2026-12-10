
import Link from "next/link";
import { Heart, Leaf, Sparkles, ArrowRight } from "lucide-react";
import { products } from "@/data/products";
import { ProductGrid } from "@/components/products/product-grid";

export default function HomePage() {
  const featuredProducts = products.filter(
    (product) => product.active && product.featured,
  );

  return (
    <main>
      <section className="hero">
        <div className="container hero-content">
          <span className="hero-eyebrow">
            Moda feminina • Mariá
          </span>

          <h1 className="hero-title">Mariá</h1>

          <p className="hero-description">
            Moda versátil para mulheres que gostam de
            se sentir bonitas e confortáveis em qualquer
            ocasião.
          </p>

          <div className="hero-actions">
            <Link href="/produtos" className="whatsapp-button">
              Conheça nossa coleção
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="hero-eyebrow">
              Escolhidas para você
            </span>

            <h2>Destaques da coleção</h2>

            <p>Conheça algumas peças da Mariá.</p>
          </div>

          <ProductGrid products={featuredProducts} />

          <div className="hero-actions">
            <Link href="/produtos" className="whatsapp-button">
              Ver todos os produtos
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section id="sobre" className="section">
        <div className="container">
          <div className="section-heading">
            <span className="hero-eyebrow">
              Nossa essência
            </span>

            <h2>Vista-se de você.</h2>

            <p>
              Beleza, conforto e autenticidade em cada detalhe.
            </p>
          </div>

          <div className="brand-values">
            <article className="value-card">
              <Heart size={30} color="#E6A0B5" />
              <h3>Feminilidade</h3>
              <p>Peças que valorizam sua beleza e estilo.</p>
            </article>

            <article className="value-card">
              <Leaf size={30} color="#E6A0B5" />
              <h3>Leveza</h3>
              <p>Conforto para acompanhar sua rotina.</p>
            </article>

            <article className="value-card">
              <Sparkles size={30} color="#E6A0B5" />
              <h3>Versatilidade</h3>
              <p>Modelos modernos e fáceis de combinar.</p>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
