import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';

const root = new URL('../dist/senderos/browser/', import.meta.url);
const port = Number(process.env.PORT ?? 8080);
const tipos = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.ico': 'image/x-icon',
};

createServer(async (peticion, respuesta) => {
  const ruta = new URL(peticion.url ?? '/', 'http://localhost').pathname;
  const archivo = new URL(`.${decodeURIComponent(ruta)}`, root);

  if (!archivo.href.startsWith(root.href)) {
    respuesta.writeHead(403).end();
    return;
  }

  try {
    const info = await stat(archivo);
    const destino = info.isDirectory() ? new URL('index.html', archivo) : archivo;
    const contenido = await readFile(destino);
    respuesta.writeHead(200, {
      'Content-Type': tipos[destino.pathname.slice(destino.pathname.lastIndexOf('.'))] ?? 'application/octet-stream',
    });
    respuesta.end(contenido);
  } catch {
    const contenido = await readFile(new URL('index.html', root));
    respuesta.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    respuesta.end(contenido);
  }
}).listen(port, () => {
  console.log(`Senderos servido en http://localhost:${port}`);
});
