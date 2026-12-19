'use strict';
const VERSION='mindwell-pwa-v1', CORE=VERSION+'-core', IMAGES=VERSION+'-images', PREFIX='mindwell-pwa-';
const ROOT=new URL('./',self.location.href), ENTRY=new URL('index.html',ROOT).href;
const FILES=['index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'].map(x=>new URL(x,ROOT).href);
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(CORE);await c.addAll(FILES.map(u=>new Request(u,{cache:'reload'})));await self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(PREFIX)&&![CORE,IMAGES].includes(k))await caches.delete(k);await self.clients.claim()})())});
const inScope=u=>u.origin===ROOT.origin&&u.pathname.startsWith(ROOT.pathname);
const imageAllowed=u=>u.origin==='https://raw.githubusercontent.com'&&u.pathname.startsWith('/MarvinNazari/exercise-images/main/images/');
async function navigate(req){const c=await caches.open(CORE);try{const res=await fetch(req,{cache:'reload'});if(res.ok){if(new URL(req.url).pathname===ROOT.pathname||new URL(req.url).pathname===new URL(ENTRY).pathname)await c.put(ENTRY,res.clone());return res}throw Error('network')}catch(_){return await c.match(ENTRY)||new Response('Mindwell necesita una primera conexión.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})}}
async function core(req){const c=await caches.open(CORE);try{const res=await fetch(req);if(res.ok){await c.put(req,res.clone());return res}throw Error('network')}catch(_){return await c.match(req)||new Response('',{status:503})}}
async function picture(req){const c=await caches.open(IMAGES),saved=await c.match(req);if(saved)return saved;try{const res=await fetch(req);if(res.ok||res.type==='opaque'){await c.put(req,res.clone());const keys=await c.keys();for(const key of keys.slice(0,Math.max(0,keys.length-100)))await c.delete(key)}return res}catch(_){return new Response('',{status:503})}}
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;const u=new URL(req.url);if(req.mode==='navigate'&&inScope(u)){e.respondWith(navigate(req));return}if(req.destination==='image'&&imageAllowed(u)){e.respondWith(picture(req));return}if(inScope(u)&&FILES.includes(u.href))e.respondWith(core(req))});

self.addEventListener('notificationclick',e=>{if(e.notification.data?.type!=='loops-eye-open')return;e.notification.close();e.waitUntil((async()=>{const list=await self.clients.matchAll({type:'window',includeUncontrolled:true});const client=list.find(c=>inScope(new URL(c.url)));if(client){await client.focus();client.postMessage({type:'loops-eye-open'});return}await self.clients.openWindow(ENTRY+'#ojos')})())});
