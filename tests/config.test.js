import { describe, expect, it } from 'vitest';
import { createWhatsappUrl, normalizeWhatsappNumber } from '../src/js/config.js';

describe('configuração de WhatsApp', () => {
  it('aceita apenas números plausíveis e remove formatação', () => {
    expect(normalizeWhatsappNumber('+55 (11) 99999-9999')).toBe('5511999999999');
    expect(normalizeWhatsappNumber('123')).toBeNull();
    expect(normalizeWhatsappNumber('')).toBeNull();
  });

  it('gera URL segura com mensagem codificada', () => {
    expect(createWhatsappUrl('5511999999999', 'Olá! Quero 1 combo.')).toBe(
      'https://wa.me/5511999999999?text=Ol%C3%A1%21+Quero+1+combo.',
    );
  });

  it('não gera link para número ausente', () => {
    expect(createWhatsappUrl(null, 'Olá')).toBeNull();
  });
});
