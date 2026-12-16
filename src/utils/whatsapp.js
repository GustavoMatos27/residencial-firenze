import { SITE_CONFIG } from '../config/site.config';

/**
 * Monta URL oficial do WhatsApp com mensagem contextual pré-preenchida.
 */
export function buildWhatsAppUrl(message) {
  const phone = String(SITE_CONFIG.WHATSAPP_NUMBER || '').replace(/\D/g, '');
  const text = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${text}`;
}

export const WHATSAPP_MESSAGES = {
  especialista: () =>
    `Olá! Vi a página oficial do ${SITE_CONFIG.PROJECT_NAME} (${SITE_CONFIG.BUILDER_NAME}) no Jardim Oceania e gostaria de falar com um especialista.`,

  tabela: () =>
    `Olá! Gostaria de receber a tabela de preços atualizada e condições de pagamento do ${SITE_CONFIG.PROJECT_NAME} (Jardim Oceania - João Pessoa).`,

  visita: () =>
    `Olá! Gostaria de agendar uma visita para conhecer o projeto ${SITE_CONFIG.PROJECT_NAME} da ${SITE_CONFIG.BUILDER_NAME}.`,

  book: () =>
    `Olá! Gostaria de receber o Book Técnico Completo e memorial descritivo do ${SITE_CONFIG.PROJECT_NAME}.`,

  planta: (planta) =>
    `Olá! Tenho interesse na planta *${planta.nome}* (${planta.metragemLabel} — ${planta.quartosLabel}, ${planta.vagasLabel}, posição ${planta.posicaoSolar}) do ${SITE_CONFIG.PROJECT_NAME}. Poderia me enviar a disponibilidade e valores atualizados?`,

  lazerItem: (item) =>
    `Olá! Gostaria de saber mais detalhes sobre o *${item.nome}* (${item.pavimento}) e as unidades disponíveis no ${SITE_CONFIG.PROJECT_NAME}.`,

  obra: () =>
    `Olá! Acompanhei o andamento da obra do ${SITE_CONFIG.PROJECT_NAME} no site e gostaria de receber atualizações e fotos recentes.`,

  flutuante: () =>
    `Olá! Estou no site do ${SITE_CONFIG.PROJECT_NAME} (${SITE_CONFIG.BUILDER_NAME}) e gostaria de atendimento personalizado.`,
};
