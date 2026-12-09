const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 5555;
const DIST_DIR = path.join(__dirname, 'dist');
const INDEX_FILE = path.join(DIST_DIR, 'index.html');

// 1. Garante que o build já existe
if (!fs.existsSync(INDEX_FILE)) {
  console.error('❌ dist/index.html não encontrado. Rode npm run build primeiro.');
  process.exit(1);
}

// 2. Inicia um servidor HTTP simples para servir o dist
const server = http.createServer((req, res) => {
  let filePath = path.join(DIST_DIR, req.url === '/' ? 'index.html' : req.url);
  const ext = path.extname(filePath);
  const mimeTypes = {
    '.html': 'text/html',
    '.js': 'application/javascript',
    '.css': 'text/css',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.svg': 'image/svg+xml',
    '.json': 'application/json',
    '.ico': 'image/x-icon',
  };
  const contentType = mimeTypes[ext] || 'application/octet-stream';

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(data);
  });
});

server.listen(PORT, async () => {
  console.log(`🖥️  Servidor local rodando em http://localhost:${PORT}`);

  const browser = await chromium.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  try {
    const page = await browser.newPage();
    console.log('🔄 Carregando a página para pré-renderização...');

    // Aguarda a rede ficar idle (sem requisições por 500ms)
    await page.goto(`http://localhost:${PORT}/`, {
      waitUntil: 'networkidle',
      timeout: 60000,
    });

    // Aguarda um pouco extra para animações e hidratação do React
    await page.waitForTimeout(3000);

    const renderedHtml = await page.content();

    fs.writeFileSync(INDEX_FILE, renderedHtml);
    console.log(`✅ Pré-renderização concluída: ${INDEX_FILE}`);
  } catch (err) {
    console.error('❌ Erro durante a pré-renderização:', err.message);
    process.exit(1);
  } finally {
    await browser.close();
    server.close();
    console.log('🏁 Servidor e navegador encerrados.');
  }
});
