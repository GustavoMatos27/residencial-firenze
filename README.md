# Residencial Firenze — Construtora Mendes KLA

Landing page institucional e de alta conversão para o **Residencial Firenze** (Jardim Oceania, João Pessoa - PB), construída com **Vite + React + Tailwind CSS** e estruturada para deploy imediato no **Netlify** com sincronização automática de acompanhamento de obra via **Google Drive**.

---

## Guia Rápido em 4 Passos (Google Drive → GitHub → Netlify)

### Passo 1 — Conferir e editar `src/config/site.config.js`
O arquivo central [src/config/site.config.js](src/config/site.config.js) já vem pré-configurado com:
- `WHATSAPP_NUMBER`: `"558398785817"`
- `GOOGLE_DRIVE_FOLDER_URL`: `"https://drive.google.com/drive/folders/1movjSHgqv5AIQ2bQzxKhLgHJx3Cu3ypm"`
- `OBRA_PROGRESS`: percentuais de Fundação, Estrutura, Alvenaria, Instalações e Acabamento.

> Para alterar qualquer link, número ou percentual de obra no futuro, basta editar esse único arquivo.

### Passo 2 — Organizar a Pasta Pública do Google Drive
1. Confirme que a pasta mãe (**Acompanhamento de obra Firenze**) está compartilhada como **Qualquer pessoa com o link → Leitor**.
2. Adicione fotos (`.jpg`, `.png`, `.webp`) ou vídeos (`.mp4`, `.mov`) diretamente na pasta ou dentro de subpastas mensais no formato:
   - `2026-12 - Fundação`
   - `2027-01 - Estrutura`
   - `2027-02 - Alvenaria`
3. O sincronizador detecta automaticamente o mês/ano e a etapa construtiva pelo nome da subpasta (ou data do arquivo).

### Passo 3 — Subir no GitHub e Publicar no Netlify
1. Crie um repositório no GitHub (ex.: `residencial-firenze`) e envie esta pasta (`residencial-firenze/`).
2. No painel do **Netlify**, clique em **Add new site → Import an existing project → GitHub** e selecione o repositório.
3. O arquivo `netlify.toml` já configura automaticamente:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
   - **Functions directory:** `netlify/functions`
4. Clique em **Deploy site**. A Netlify Function `/api/obra-drive` passa a ler a pasta pública do Drive em tempo real imediatamente (sem precisar de chave de API!).

### Passo 4 — Ativar a Atualização Automática Diária (GitHub Actions + Netlify Build Hook)
1. No Netlify, acesse **Site configuration → Build & deploy → Build hooks → Add build hook** (ex.: nome `Sync Drive Obra`) e copie a URL gerada.
2. No GitHub, acesse **Settings → Secrets and variables → Actions → New repository secret** e cadastre:
   - `NETLIFY_BUILD_HOOK_URL` *(recomendado)*: URL do Build Hook copiada do Netlify.
   - `GOOGLE_DRIVE_FOLDER_URL` *(opcional)*: se quiser sobrescrever o link definido no `site.config.js`.
   - `GOOGLE_DRIVE_API_KEY` *(opcional)*: chave da Google Drive API v3 para metadados completos de data/criação em pastas muito grandes.
3. Pronto! O workflow `.github/workflows/sync-drive-netlify.yml` roda todos os dias às **07h (Brasília)** — e também pode ser disparado manualmente com 1 clique na aba **Actions** do GitHub.
