/**
 * Dados externos centralizados. Nenhum número real é inventado no código.
 *
 * Para produção, preencha as variáveis VITE_WHATSAPP_FRANGUINN e
 * VITE_WHATSAPP_HAMBURGUINN com país + DDD + número, somente dígitos.
 */
export const LINKS = {
  franguinn: {
    whatsapp: normalizeWhatsappNumber(import.meta.env.VITE_WHATSAPP_FRANGUINN),
  },
  hamburguinn: {
    whatsapp: normalizeWhatsappNumber(import.meta.env.VITE_WHATSAPP_HAMBURGUINN),
  },
};

export const WHATSAPP_MENSAGEM = {
  franguinn: 'Olá! Vim pelo site e quero fazer um pedido no Franguinn.',
  hamburguinn: 'Olá! Vim pelo site e quero fazer um pedido no Hamburguinn.',
};

export function normalizeWhatsappNumber(value) {
  const digits = String(value ?? '').replace(/\D/g, '');
  return /^\d{10,15}$/.test(digits) ? digits : null;
}

export function createWhatsappUrl(number, message = '') {
  const normalized = normalizeWhatsappNumber(number);
  if (!normalized) return null;

  const query = new URLSearchParams({ text: message });
  return `https://wa.me/${normalized}?${query.toString()}`;
}
