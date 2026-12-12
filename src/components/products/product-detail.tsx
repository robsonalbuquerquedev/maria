
"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import type { SupabaseProduct } from "@/types/supabase-product";
import {
  createProductMessage,
  createWhatsAppUrl,
} from "@/lib/whatsapp/whatsapp";

interface ProductDetailProps {
  product: SupabaseProduct;
}

export function ProductDetail({ product }: ProductDetailProps) {
  const [selectedColorId, setSelectedColorId] = useState<string | null>(
    product.colors[0]?.id ?? null,
  );

  const [selectedImageId, setSelectedImageId] = useState<string | null>(null);

  const selectedColor = product.colors.find(
    (color) => color.id === selectedColorId,
  );

  const isAvailable = (selectedColor?.stockQuantity ?? 0) > 0;

  const visibleImages = product.images.filter(
    (image) =>
      image.colorId === null || image.colorId === selectedColorId,
  );

  const activeImage =
    visibleImages.find((image) => image.id === selectedImageId) ??
    visibleImages[0];

  const formattedPrice = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(product.price);

  const message = createProductMessage(
    product.name,
    product.sizeLabel,
    selectedColor?.name ?? "Não informada",
  );

  return (
    <main className="section">
      <div className="container product-detail">
        <div className="product-gallery">
          <div className="product-detail-image">
            {activeImage ? (
              <div
                className="product-gallery-main-image"
                role="img"
                aria-label={activeImage.altText ?? product.name}
                style={{
                  backgroundImage: `url("${activeImage.url}")`,
                }}
              />
            ) : (
              <span>Foto em breve</span>
            )}
          </div>

          {visibleImages.length > 1 && (
            <div className="product-gallery-thumbnails">
              {visibleImages.map((image) => (
                <button
                  key={image.id}
                  type="button"
                  className={`product-gallery-thumbnail ${
                    activeImage?.id === image.id
                      ? "product-gallery-thumbnail-active"
                      : ""
                  }`}
                  onClick={() => setSelectedImageId(image.id)}
                  aria-label={`Ver fotografia ${image.sortOrder + 1}`}
                  aria-pressed={activeImage?.id === image.id}
                  style={{
                    backgroundImage: `url("${image.url}")`,
                  }}
                />
              ))}
            </div>
          )}
        </div>

        <div className="product-detail-info">
          <span className="hero-eyebrow">Coleção Mariá</span>

          <h1>{product.name}</h1>

          <strong className="detail-price">{formattedPrice}</strong>

          <p>{product.description}</p>

          {product.material && (
            <div className="product-detail-attribute">
              <strong>Material:</strong>
              <span>{product.material}</span>
            </div>
          )}

          {product.sizeLabel && (
            <div className="product-detail-attribute">
              <strong>Tamanho:</strong>
              <span>{product.sizeLabel}</span>
            </div>
          )}

          {product.colors.length > 0 && (
            <div className="product-color-selector">
              <h3>Escolha uma cor</h3>

              <div className="product-color-options">
                {product.colors.map((color) => (
                  <button
                    key={color.id}
                    type="button"
                    className={`product-color-button ${
                      selectedColorId === color.id
                        ? "product-color-button-active"
                        : ""
                    }`}
                    onClick={() => {
                      setSelectedColorId(color.id);
                      setSelectedImageId(null);
                    }}
                    aria-pressed={selectedColorId === color.id}
                  >
                    {color.name}
                  </button>
                ))}
              </div>

              {selectedColor && (
                <>
                  <p className="product-selected-color">
                    Cor selecionada: {selectedColor.name}
                  </p>

                  <p
                    className="product-stock-status"
                    role="status"
                  >
                    {isAvailable
                      ? selectedColor.stockQuantity === 1
                        ? "Última unidade disponível"
                        : "Disponível"
                      : "Esgotado"}
                  </p>
                </>
              )}
            </div>
          )}

          {isAvailable ? (
            <a
              href={createWhatsAppUrl(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-button"
            >
              <MessageCircle size={18} />
              Consultar pelo WhatsApp
            </a>
          ) : (
            <button
              type="button"
              className="whatsapp-button"
              disabled
            >
              Produto esgotado
            </button>
          )}
        </div>
      </div>
    </main>
  );
}
