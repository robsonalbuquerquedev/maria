
const WHATSAPP_NUMBER = "5581998560169";

export function createWhatsAppUrl(message: string) {
  const encodedMessage = encodeURIComponent(message);

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
}

export function createProductMessage(
  productName: string,
  sizeInformation: string | null,
  color: string,
  isOutOfStock = false,
) {
  return [
    "Olá! Tenho interesse em um produto da Mariá.",
    "",
    `Produto: ${productName}`,
    ...(sizeInformation
      ? [`Informação de tamanho: ${sizeInformation}`]
      : []),
    `Cor: ${color}`,
    "",
    isOutOfStock
      ? "Vi que este produto está esgotado. Gostaria de saber se haverá reposição ou possibilidade de encomenda."
      : "Gostaria de consultar a disponibilidade e finalizar minha compra.",
  ].join("\n");
}
