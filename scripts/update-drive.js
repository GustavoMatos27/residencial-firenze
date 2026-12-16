#!/usr/bin/env node
/**
 * Script CLI: update-drive.js
 * ----------------------------------------------------------------------------
 * Sincroniza a pasta mãe do Google Drive (definida em src/config/site.config.js
 * ou via variável de ambiente GOOGLE_DRIVE_FOLDER_URL) e salva o snapshot
 * atualizado em public/obra-data.json.
 *
 * Uso manual:
 *   npm run sync:drive
 *
 * Uso automático:
 *   Executado diariamente pelo GitHub Actions (.github/workflows/sync-drive-netlify.yml)
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_CONFIG } from '../src/config/site.config.js';
import { syncDriveFolder } from '../netlify/functions/sync-drive.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const OUTPUT_PATH = path.resolve(__dirname, '..', 'public', 'obra-data.json');

async function main() {
  const folderUrl =
    process.env.GOOGLE_DRIVE_FOLDER_URL || SITE_CONFIG.GOOGLE_DRIVE_FOLDER_URL;
  const apiKey = process.env.GOOGLE_DRIVE_API_KEY || '';

  console.log(`[Firenze Sync] Varrendo pasta do Google Drive: ${folderUrl}`);
  console.log(
    `[Firenze Sync] Modo: ${apiKey ? 'Google Drive API v3 (+ fallback público)' : 'Pasta Pública Zero-Key'}`
  );

  const payload = await syncDriveFolder(folderUrl, apiKey);

  await fs.mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
  await fs.writeFile(OUTPUT_PATH, JSON.stringify(payload, null, 2) + '\n', 'utf8');

  console.log(
    `[Firenze Sync] Concluído! ${payload.totalItems} arquivos (${payload.totalPhotos} fotos, ${payload.totalVideos} vídeos) em ${payload.groups.length} grupos mensais.`
  );
  console.log(`[Firenze Sync] Arquivo salvo em: ${OUTPUT_PATH}`);
}

main().catch((err) => {
  console.error('[Firenze Sync] Erro ao sincronizar Google Drive:', err.message);
  process.exit(1);
});
