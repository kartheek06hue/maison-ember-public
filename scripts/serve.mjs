import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createGzip } from 'node:zlib';

const root = fileURLToPath(new URL('../out', import.meta.url));
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
const host = process.env.HOST || '127.0.0.1';
const port = Number(process.env.PORT || 3100);
const types = {
  '.css': 'text/css',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
};

const server = createServer(async (request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  } catch {
    response.writeHead(400).end();
    return;
  }

  if (basePath && pathname === basePath) {
    response.writeHead(308, { Location: `${basePath}/` }).end();
    return;
  }
  if (!pathname.startsWith(`${basePath}/`)) {
    response.writeHead(404).end();
    return;
  }

  let file = resolve(root, `.${pathname.slice(basePath.length)}`);
  if (file !== root && !file.startsWith(root + sep)) {
    response.writeHead(403).end();
    return;
  }

  let status = 200;
  try {
    let info = await stat(file);
    if (info.isDirectory()) {
      if (!pathname.endsWith('/')) {
        const canonical = relative(root, file).split(sep).map(encodeURIComponent).join('/');
        response.writeHead(308, { Location: `${basePath}/${canonical}/` }).end();
        return;
      }
      file = resolve(file, 'index.html');
      info = await stat(file);
    }
    if (!info.isFile()) throw new Error('File unavailable');
  } catch {
    status = 404;
    file = resolve(root, '404.html');
  }

  const type = types[extname(file)] || 'application/octet-stream';
  const compressible = type.startsWith('text/') || type === 'application/json';
  const gzipAccepted = request.headers['accept-encoding']?.split(',').some((entry) => {
    const [encoding, weight] = entry.trim().split(';');
    return encoding === 'gzip' && (!weight || Number(weight.trim().replace(/^q=/, '')) > 0);
  });
  const compress = compressible && gzipAccepted;
  response.writeHead(status, {
    'Content-Type': type,
    'X-Content-Type-Options': 'nosniff',
    ...(compressible ? { Vary: 'Accept-Encoding' } : {}),
    ...(compress ? { 'Content-Encoding': 'gzip' } : {}),
  });
  if (request.method === 'HEAD') {
    response.end();
    return;
  }
  const stream = createReadStream(file).on('error', () => response.end());
  const body = compress ? stream.pipe(createGzip()) : stream;
  body.pipe(response);
});

await stat(resolve(root, 'index.html'));
server.listen(port, host, () => process.stdout.write(`Serving static export on http://${host}:${port}${basePath}/\n`));
