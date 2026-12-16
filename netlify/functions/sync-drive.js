/**
 * Netlify Function: sync-drive
 * ----------------------------------------------------------------------------
 * Varre automaticamente a pasta pública do Google Drive (GOOGLE_DRIVE_FOLDER_URL)
 * incluindo subpastas mensais (ex: "2026-12 - Fundação", "2027-01 - Estrutura").
 *
 * Funciona em modo híbrido:
 * 1) Se GOOGLE_DRIVE_API_KEY estiver configurada nas variáveis de ambiente do
 *    Netlify, utiliza a Google Drive API v3 oficial (mais metadados e precisão).
 * 2) Sem API Key, faz leitura direta da visualização pública da pasta
 *    (embeddedfolderview), exigindo apenas que a pasta esteja compartilhada
 *    como "Qualquer pessoa com o link -> Leitor".
 */

import { SITE_CONFIG, extractDriveFolderId } from '../../src/config/site.config.js';

const IMAGE_EXTS = new Set(['jpg', 'jpeg', 'png', 'webp', 'gif', 'heic']);
const VIDEO_EXTS = new Set(['mp4', 'mov', 'webm', 'm4v']);

const MONTHS_PT = [
  'Janeiro',
  'Fevereiro',
  'Março',
  'Abril',
  'Maio',
  'Junho',
  'Julho',
  'Agosto',
  'Setembro',
  'Outubro',
  'Novembro',
  'Dezembro',
];

const MONTH_NAME_MAP = {
  jan: 1, janeiro: 1,
  fev: 2, fevereiro: 2, feb: 2,
  mar: 3, marco: 3, 'março': 3,
  abr: 4, abril: 4, apr: 4,
  mai: 5, maio: 5, may: 5,
  jun: 6, junho: 6,
  jul: 7, julho: 7,
  ago: 8, agosto: 8, aug: 8,
  set: 9, setembro: 9, sep: 9,
  out: 10, outubro: 10, oct: 10,
  nov: 11, novembro: 11,
  dez: 12, dezembro: 12, dec: 12,
};

function getExtension(name = '') {
  const parts = String(name).toLowerCase().split('.');
  return parts.length > 1 ? parts.pop() : '';
}

function classifyMedia(name = '', mimeType = '') {
  const mime = String(mimeType).toLowerCase();
  if (mime.startsWith('image/')) return 'image';
  if (mime.startsWith('video/')) return 'video';
  const ext = getExtension(name);
  if (IMAGE_EXTS.has(ext)) return 'image';
  if (VIDEO_EXTS.has(ext)) return 'video';
  return null;
}

function parseFolderMetadata(folderName = '', fallbackDateIso = null) {
  const clean = String(folderName || '').trim();

  // Formato "2026-12 - Fundação" ou "2026_12 Estrutura" ou "2026/12"
  const ymMatch = clean.match(/\b(20\d{2})[-_/.\s](0?[1-9]|1[0-2])\b/);
  if (ymMatch) {
    const year = Number(ymMatch[1]);
    const month = Number(ymMatch[2]);
    const stage = clean
      .replace(ymMatch[0], '')
      .replace(/^[\s\-–—:|]+|[\s\-–—:|]+$/g, '')
      .trim();
    return {
      monthKey: `${year}-${String(month).padStart(2, '0')}`,
      monthLabel: `${MONTHS_PT[month - 1]} ${year}`,
      stage: stage || 'Registro da Obra',
    };
  }

  // Formato "12-2026" ou "12/2026"
  const myMatch = clean.match(/\b(0?[1-9]|1[0-2])[-_/.](20\d{2})\b/);
  if (myMatch) {
    const month = Number(myMatch[1]);
    const year = Number(myMatch[2]);
    const stage = clean
      .replace(myMatch[0], '')
      .replace(/^[\s\-–—:|]+|[\s\-–—:|]+$/g, '')
      .trim();
    return {
      monthKey: `${year}-${String(month).padStart(2, '0')}`,
      monthLabel: `${MONTHS_PT[month - 1]} ${year}`,
      stage: stage || 'Registro da Obra',
    };
  }

  // Formato textual "Dezembro 2026 - Estrutura"
  const lower = clean.toLowerCase();
  const yearOnly = lower.match(/\b(20\d{2})\b/);
  if (yearOnly) {
    const year = Number(yearOnly[1]);
    for (const [token, mNum] of Object.entries(MONTH_NAME_MAP)) {
      const re = new RegExp(`\\b${token}\\b`, 'i');
      if (re.test(lower)) {
        const stage = clean
          .replace(new RegExp(`\\b${token}\\b`, 'i'), '')
          .replace(yearOnly[0], '')
          .replace(/^[\s\-–—:|de]+|[\s\-–—:|]+$/gi, '')
          .trim();
        return {
          monthKey: `${year}-${String(mNum).padStart(2, '0')}`,
          monthLabel: `${MONTHS_PT[mNum - 1]} ${year}`,
          stage: stage || 'Registro da Obra',
        };
      }
    }
  }

  // Fallback: metadados de data do arquivo
  const dt = fallbackDateIso ? new Date(fallbackDateIso) : new Date();
  const validDate = Number.isNaN(dt.getTime()) ? new Date() : dt;
  const year = validDate.getUTCFullYear();
  const month = validDate.getUTCMonth() + 1;

  return {
    monthKey: `${year}-${String(month).padStart(2, '0')}`,
    monthLabel: `${MONTHS_PT[month - 1]} ${year}`,
    stage: clean && clean !== 'Raiz' ? clean : 'Registros Gerais',
  };
}

function buildMediaItem({ id, name, mimeType, createdTime, modifiedTime, folderName }) {
  const type = classifyMedia(name, mimeType);
  if (!type) return null;

  const dateIso = createdTime || modifiedTime || new Date().toISOString();
  const meta = parseFolderMetadata(folderName, dateIso);

  const isVideo = type === 'video';
  return {
    id,
    name: String(name || 'Registro da Obra').replace(/\.[^.]+$/, ''),
    fileName: name,
    type,
    mimeType: mimeType || (isVideo ? 'video/mp4' : 'image/jpeg'),
    monthKey: meta.monthKey,
    monthLabel: meta.monthLabel,
    stage: meta.stage,
    folderName: folderName || 'Raiz',
    date: dateIso,
    // Links otimizados do Google Drive
    url: isVideo
      ? `https://drive.google.com/file/d/${id}/preview`
      : `https://lh3.googleusercontent.com/d/${id}=w1600`,
    thumbnailUrl: isVideo
      ? `https://drive.google.com/thumbnail?id=${id}&sz=w800`
      : `https://lh3.googleusercontent.com/d/${id}=w720`,
    driveViewUrl: `https://drive.google.com/file/d/${id}/view`,
  };
}

// ---------------------------------------------------------------------------
// MODO A: Google Drive API v3 (quando GOOGLE_DRIVE_API_KEY está configurada)
// ---------------------------------------------------------------------------
async function fetchViaDriveApi(folderId, apiKey, folderName = 'Raiz', depth = 0) {
  const query = encodeURIComponent(`'${folderId}' in parents and trashed = false`);
  const fields = encodeURIComponent(
    'nextPageToken,files(id,name,mimeType,createdTime,modifiedTime,thumbnailLink)'
  );
  const items = [];
  let pageToken = '';

  do {
    const url =
      `https://www.googleapis.com/drive/v3/files?q=${query}` +
      `&fields=${fields}&orderBy=createdTime desc&pageSize=100` +
      `&supportsAllDrives=true&includeItemsFromAllDrives=true` +
      `&key=${encodeURIComponent(apiKey)}` +
      (pageToken ? `&pageToken=${encodeURIComponent(pageToken)}` : '');

    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`Google Drive API retornou HTTP ${res.status}`);
    }
    const data = await res.json();
    const files = data.files || [];

    for (const file of files) {
      if (file.mimeType === 'application/vnd.google-apps.folder') {
        if (depth < 2) {
          const subItems = await fetchViaDriveApi(file.id, apiKey, file.name, depth + 1);
          items.push(...subItems);
        }
      } else {
        const media = buildMediaItem({
          id: file.id,
          name: file.name,
          mimeType: file.mimeType,
          createdTime: file.createdTime,
          modifiedTime: file.modifiedTime,
          folderName,
        });
        if (media) items.push(media);
      }
    }

    pageToken = data.nextPageToken || '';
  } while (pageToken);

  return items;
}

// ---------------------------------------------------------------------------
// MODO B: Varredura Pública Zero-Key (embeddedfolderview)
// ---------------------------------------------------------------------------
function decodeHtmlEntities(str = '') {
  return String(str)
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .trim();
}

async function fetchViaPublicFolderHtml(folderId, folderName = 'Raiz', depth = 0) {
  const url = `https://drive.google.com/embeddedfolderview?id=${encodeURIComponent(folderId)}#list`;
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (compatible; ResidencialFirenzeSync/1.0)',
      Accept: 'text/html,application/xhtml+xml',
    },
  });

  if (!res.ok) {
    throw new Error(`Pasta pública do Drive retornou HTTP ${res.status}`);
  }

  const html = await res.text();
  const items = [];
  const subFolders = [];
  const seenIds = new Set();

  // Extrai entradas de arquivos e subpastas na listagem HTML pública do Drive
  const entryRegex = /<div class="flip-entry"[^>]*id="entry-([^"]+)"[\s\S]*?<a[^>]*href="([^"]+)"[^>]*>[\s\S]*?<div class="flip-entry-title">([^<]+)<\/div>/gi;
  let match;

  while ((match = entryRegex.exec(html)) !== null) {
    const entryId = match[1].trim();
    const href = match[2].trim();
    const rawTitle = decodeHtmlEntities(match[3]);
    if (!entryId || seenIds.has(entryId)) continue;
    seenIds.add(entryId);

    if (href.includes('/folders/')) {
      subFolders.push({ id: entryId, name: rawTitle });
    } else if (href.includes('/file/d/')) {
      const media = buildMediaItem({
        id: entryId,
        name: rawTitle,
        mimeType: '',
        createdTime: null,
        modifiedTime: null,
        folderName,
      });
      if (media) items.push(media);
    }
  }

  // Fallback secundário caso o layout HTML mude
  if (items.length === 0 && subFolders.length === 0) {
    const fileLinkRegex = /https:\/\/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)\/view[^>]*>([^<]+)/gi;
    while ((match = fileLinkRegex.exec(html)) !== null) {
      const id = match[1];
      const title = decodeHtmlEntities(match[2]);
      if (seenIds.has(id)) continue;
      seenIds.add(id);
      const media = buildMediaItem({ id, name: title, folderName });
      if (media) items.push(media);
    }
  }

  // Varre subpastas mensais (até 2 níveis)
  if (depth < 2 && subFolders.length > 0) {
    for (const sf of subFolders) {
      try {
        const subItems = await fetchViaPublicFolderHtml(sf.id, sf.name, depth + 1);
        items.push(...subItems);
      } catch {
        // Continua caso alguma subpasta específica esteja restrita
      }
    }
  }

  return items;
}

function groupByMonth(items = []) {
  const groupsMap = new Map();
  for (const item of items) {
    const key = `${item.monthKey}::${item.stage}`;
    if (!groupsMap.has(key)) {
      groupsMap.set(key, {
        id: key,
        monthKey: item.monthKey,
        monthLabel: item.monthLabel,
        stage: item.stage,
        items: [],
      });
    }
    groupsMap.get(key).items.push(item);
  }

  return Array.from(groupsMap.values()).sort((a, b) =>
    b.monthKey.localeCompare(a.monthKey)
  );
}

export async function syncDriveFolder(folderUrlOrId, apiKey = '') {
  const folderId = extractDriveFolderId(folderUrlOrId);
  if (!folderId) {
    throw new Error('GOOGLE_DRIVE_FOLDER_URL inválida ou vazia.');
  }

  let items = [];
  let sourceMode = 'public-html';

  if (apiKey) {
    try {
      items = await fetchViaDriveApi(folderId, apiKey);
      sourceMode = 'drive-api-v3';
    } catch {
      items = await fetchViaPublicFolderHtml(folderId);
      sourceMode = 'public-html-fallback';
    }
  } else {
    items = await fetchViaPublicFolderHtml(folderId);
    sourceMode = 'public-html';
  }

  // Ordena do mais recente para o mais antigo
  items.sort((a, b) => String(b.date).localeCompare(String(a.date)));

  return {
    folderId,
    folderUrl: `https://drive.google.com/drive/folders/${folderId}`,
    syncedAt: new Date().toISOString(),
    sourceMode,
    totalItems: items.length,
    totalPhotos: items.filter((i) => i.type === 'image').length,
    totalVideos: items.filter((i) => i.type === 'video').length,
    groups: groupByMonth(items),
    items,
  };
}

// Handler padrão Netlify Functions (compatível com Netlify Functions v1 & v2)
export const handler = async (event) => {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
  };

  try {
    const folderInput =
      event?.queryStringParameters?.folder ||
      process.env.GOOGLE_DRIVE_FOLDER_URL ||
      SITE_CONFIG.GOOGLE_DRIVE_FOLDER_URL;

    const apiKey = process.env.GOOGLE_DRIVE_API_KEY || '';
    const payload = await syncDriveFolder(folderInput, apiKey);

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify(payload),
    };
  } catch (error) {
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        folderId: extractDriveFolderId(SITE_CONFIG.GOOGLE_DRIVE_FOLDER_URL),
        folderUrl: SITE_CONFIG.GOOGLE_DRIVE_FOLDER_URL,
        syncedAt: new Date().toISOString(),
        sourceMode: 'error-fallback',
        error: error.message,
        totalItems: 0,
        totalPhotos: 0,
        totalVideos: 0,
        groups: [],
        items: [],
      }),
    };
  }
};
