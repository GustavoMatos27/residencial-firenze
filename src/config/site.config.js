/**
 * ============================================================================
 * CONFIGURAÇÃO CENTRAL — RESIDENCIAL FIRENZE (CONSTRUTORA MENDES KLA)
 * ============================================================================
 * Edite apenas este arquivo para atualizar WhatsApp, pasta do Google Drive,
 * percentuais da obra e os 3 vídeos institucionais do empreendimento.
 */

export const SITE_CONFIG = {
  // Identificação do empreendimento
  PROJECT_NAME: 'Residencial Firenze',
  PROJECT_SUBTITLE: 'FiRenze Residence',
  BUILDER_NAME: 'Construtora Mendes KLA',
  CITY: 'João Pessoa - PB',
  NEIGHBORHOOD: 'Jardim Oceania',
  ADDRESS: 'Rua Carmem Romero — Jardim Oceania, João Pessoa - PB',
  TAGLINE: 'Atemporal como a arte. Exclusivo como você.',
  YEARS_EXPERIENCE: 34,
  FOUNDED_YEAR: 1991,

  // --------------------------------------------------------------------------
  // WHATSAPP COMERCIAL (somente números com DDI 55 + DDD)
  // --------------------------------------------------------------------------
  WHATSAPP_NUMBER: '558398785817',
  WHATSAPP_DISPLAY: '(83) 9878-5817',

  // --------------------------------------------------------------------------
  // LINK MÃE DA PASTA PÚBLICA DO GOOGLE DRIVE (ACOMPANHAMENTO DE OBRA)
  // Basta deixar a pasta pública ("Qualquer pessoa com o link -> Leitor")
  // e adicionar fotos (.jpg, .png, .webp) ou vídeos (.mp4, .mov),
  // soltos ou em subpastas mensais como: "2026-12 - Fundação"
  // --------------------------------------------------------------------------
  GOOGLE_DRIVE_FOLDER_URL:
    'https://drive.google.com/drive/folders/1movjSHgqv5AIQ2bQzxKhLgHJx3Cu3ypm',

  // Endpoint da Netlify Function (tempo real) + fallback estático
  DRIVE_SYNC_ENDPOINT: '/api/obra-drive',
  DRIVE_STATIC_FALLBACK: '/obra-data.json',

  // --------------------------------------------------------------------------
  // PERCENTUAIS ATUAIS DA OBRA (0 a 100)
  // O progresso geral é calculado automaticamente pela média ponderada abaixo.
  // --------------------------------------------------------------------------
  OBRA_STAGE_LABEL: 'Obra em Andamento',
  OBRA_LAST_UPDATE: 'Dezembro 2026',
  OBRA_PREVISAO_ENTREGA: 'Consulte o cronograma atualizado',
  OBRA_PROGRESS: [
    {
      id: 'fundacao',
      name: 'Fundação',
      percent: 100,
      weight: 0.2,
      description: 'Terraplenagem, contenção, estaqueamento e blocos de fundação concluídos.',
    },
    {
      id: 'estrutura',
      name: 'Estrutura',
      percent: 45,
      weight: 0.25,
      description: 'Execução de pilares, vigas e concretagem das lajes dos pavimentos.',
    },
    {
      id: 'alvenaria',
      name: 'Alvenaria',
      percent: 20,
      weight: 0.2,
      description: 'Vedações internas e externas com precisão dimensional e conforto acústico.',
    },
    {
      id: 'instalacoes',
      name: 'Instalações',
      percent: 10,
      weight: 0.15,
      description: 'Infraestrutura elétrica, hidráulica, pré-instalação de ar-condicionado e lógica.',
    },
    {
      id: 'acabamento',
      name: 'Acabamento',
      percent: 0,
      weight: 0.2,
      description: 'Revestimentos nobres, fachada contemporânea, iluminação LED e ambientação.',
    },
  ],

  // --------------------------------------------------------------------------
  // VÍDEOS DO EMPREENDIMENTO (3 posições estratégicas)
  // Os arquivos em /videos/ foram otimizados para carregamento imediato no Netlify.
  // Caso deseje inserir um 3º arquivo exclusivo para o Lazer, basta salvar em
  // public/videos/firenze-lazer.mp4 e atualizar o caminho abaixo.
  // --------------------------------------------------------------------------
  VIDEOS: {
    hero: {
      src: '/videos/firenze-tour.mp4',
      poster: '/images/renders/fachada-hero.jpg',
      title: 'Residencial Firenze — Tour Cinematográfico',
      orientation: 'portrait',
    },
    concept: {
      src: '/videos/firenze-atemporal.mp4',
      poster: '/images/renders/fachada-conceito.jpg',
      title: 'Elegância Atemporal — A Visão da Construtora Mendes KLA',
      caption:
        '"Existe uma diferença entre aquilo que chama a atenção hoje e aquilo que continua relevante com o passar do tempo."',
      orientation: 'portrait',
    },
    leisure: {
      src: '/videos/firenze-tour.mp4',
      poster: '/images/renders/piscina.jpg',
      title: 'Experiência Completa no Mezanino e Áreas Comuns',
      caption:
        'Piscina adulto e infantil, deck molhado, pool bar, academia, coworking, espaço pet e muito mais.',
      orientation: 'portrait',
    },
  },

  // --------------------------------------------------------------------------
  // LOGOS OFICIAIS (extraídas em alta definição do Book Oficial)
  // --------------------------------------------------------------------------
  LOGOS: {
    firenzeLight: '/images/logos/logo-firenze-light.png',
    firenzeDark: '/images/logos/logo-firenze-dark.png',
    mendesLight: '/images/logos/logo-mendes-kla-light.png',
    mendesDark: '/images/logos/logo-mendes-kla-dark.png',
  },

  // Registro / Texto Legal extraído da contracapa do Book
  LEGAL_NOTICE:
    'Material preliminar sujeito a alterações. Áreas equipadas e decoradas conforme memorial descritivo e contrato particular de compromisso de compra e venda. Todas as imagens são ilustrativas do projeto.',
};

export function extractDriveFolderId(urlOrId = '') {
  if (!urlOrId) return '';
  const clean = String(urlOrId).trim();
  const folderMatch = clean.match(/\/folders\/([a-zA-Z0-9_-]+)/);
  if (folderMatch) return folderMatch[1];
  const idParamMatch = clean.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (idParamMatch) return idParamMatch[1];
  if (/^[a-zA-Z0-9_-]{15,}$/.test(clean)) return clean;
  return '';
}

export function calculateOverallProgress(stages = SITE_CONFIG.OBRA_PROGRESS) {
  if (!Array.isArray(stages) || stages.length === 0) return 0;
  const totalWeight = stages.reduce((acc, s) => acc + (s.weight || 1), 0);
  const weighted = stages.reduce(
    (acc, s) => acc + (Number(s.percent) || 0) * (s.weight || 1),
    0
  );
  return Math.round(weighted / (totalWeight || 1));
}

export default SITE_CONFIG;
