const C='aura-v1796691783';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./icon-192.png'])).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);if(u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match('./index.html'))));
});
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(x){d={title:'Aura',body:e.data&&e.data.text()}}
  e.waitUntil(self.registration.showNotification(d.title||'Aura · Pedidos',{body:d.body||'',tag:d.tag||undefined,renotify:true,icon:'icon-192.png',badge:'icon-192.png',vibrate:[200,100,200,100,300],requireInteraction:d.view&&d.view!=='cliente',data:{view:d.view||''}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const v=e.notification.data&&e.notification.data.view;const url=new URL('./'+(v&&v!=='cliente'?'#'+v:''),self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if(c.url.startsWith(self.registration.scope)){c.focus();return}}return self.clients.openWindow(url)}))});
