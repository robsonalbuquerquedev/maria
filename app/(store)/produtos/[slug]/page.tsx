
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { getProductBySlug } from "@/data/products";
import { createProductMessage, createWhatsAppUrl } from "@/lib/whatsapp/whatsapp";
import { getProductAvailability } from "@/data/products";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Produto não encontrado" };
  }

  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductPage({
  params,
}: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const availability = getProductAvailability(product);

  return (
    <main className="section">
      <div className="container product-detail">
        <div className="product-detail-image">
          {product.images[0] ? (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          ) : (
            <span>Foto em breve</span>
          )}
        </div>

        <div className="product-detail-info">
          <span className="hero-eyebrow">
            {product.category}
          </span>

          <h1>{product.name}</h1>

          <strong className="detail-price">
            {new Intl.NumberFormat("pt-BR", {
              style: "currency",
              currency: "BRL",
            }).format(product.price)}
          </strong>

          <p>{product.description}</p>

          <h3>Escolha seu tamanho</h3>

          <div className="product-variants">
            {product.variants.map((variant) => (
              <div
                key={variant.id}
                className={`variant-item ${
                  variant.stock === 0 ? "variant-unavailable" : ""
                }`}
              >
                <strong>{variant.size}</strong>
                <span>{variant.color}</span>
                <small>
                  {variant.stock > 0
                    ? `${variant.stock} disponível(is)`
                    : "Esgotado"}
                </small>
              </div>
            ))}
          </div>

          <p className="detail-availability">
            {availability === "out-of-stock"
              ? "Produto esgotado"
              : availability === "low-stock"
                ? "Últimas unidades disponíveis"
                : "Produto disponível"}
          </p>

          {availability !== "out-of-stock" && (
            <div className="detail-whatsapp-links">
              {product.variants
                .filter((variant) => variant.stock > 0)
                .map((variant) => {
                  const message = createProductMessage(
                    product.name,
                    variant.size,
                    variant.color,
                  );

                  return (
                    <a
                      key={variant.id}
                      href={createWhatsAppUrl(message)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="whatsapp-button"
                    >
                      <MessageCircle size={17} />
                      Consultar tamanho {variant.size}
                    </a>
                  );
                })}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
