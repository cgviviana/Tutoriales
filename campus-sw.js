/* Mi Campus: acceso conectado; no almacena páginas ni datos personales en Cache Storage. */
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 const u=new URL(event.request.url),base=new URL(self.registration.scope);
 if(event.request.mode!=='navigate'||u.origin!==base.origin||![base.pathname,base.pathname+'index.html'].includes(u.pathname))return;
 event.respondWith(fetch(event.request).catch(()=>new Response('<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Mi Campus</title><body style="font:18px system-ui;background:#faf7ff;color:#3a3157;padding:32px"><h1>Mi Campus</h1><p>Necesitas conexión a internet para abrir tus tutoriales.</p><button onclick="location.reload()" style="font:inherit;padding:12px">Reintentar</button></body></html>',{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}})));
});