
const WHATSAPP_NUMBER = "5581998560169";

export function createWhatsAppUrl(message: string) {
  const encodedMessage = encodeURIComponent(message);

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
}

export function createProductMessage(
  productName: string,
  size: string,
  color: string,
) {
  return [
    "Olá! Tenho interesse em um produto da Mariá.",
    "",
    `Produto: ${productName}`,
    `Tamanho: ${size}`,
    `Cor: ${color}`,
    "",
    "Gostaria de consultar a disponibilidade e finalizar minha compra.",
  ].join("\n");
}
