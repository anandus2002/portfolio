import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const preferredPort = Number.parseInt(process.env.PORT || '5173', 10);

const mimeTypes = new Map([
  ['.css', 'text/css; charset=utf-8'],
  ['.html', 'text/html; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.json', 'application/json; charset=utf-8'],
  ['.pdf', 'application/pdf'],
  ['.png', 'image/png'],
  ['.svg', 'image/svg+xml'],
  ['.webp', 'image/webp'],
]);

function resolveRequest(url = '/') {
  const parsed = new URL(url, `http://127.0.0.1:${preferredPort}`);
  const pathname = decodeURIComponent(parsed.pathname);
  const requested = pathname === '/' ? '/index.html' : pathname;
  const resolved = path.normalize(path.join(dist, requested));

  if (!resolved.startsWith(dist)) {
    return path.join(dist, 'index.html');
  }

  return resolved;
}

function listen(port) {
  const server = createServer(async (request, response) => {
    let filePath = resolveRequest(request.url);

    try {
      const info = await stat(filePath);
      if (info.isDirectory()) {
        filePath = path.join(filePath, 'index.html');
      }
    } catch {
      filePath = path.join(dist, 'index.html');
    }

    try {
      const body = await readFile(filePath);
      response.writeHead(200, {
        'Content-Type': mimeTypes.get(path.extname(filePath)) || 'application/octet-stream',
      });
      response.end(body);
    } catch {
      response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      response.end('Not found');
    }
  });

  server.on('error', (error) => {
    if (error.code === 'EADDRINUSE' && port < preferredPort + 10) {
      listen(port + 1);
      return;
    }

    throw error;
  });

  server.listen(port, '127.0.0.1', () => {
    console.log(`Portfolio preview: http://127.0.0.1:${port}/`);
  });
}

listen(preferredPort);
