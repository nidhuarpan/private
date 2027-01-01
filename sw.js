const C='srn-v61',F=['./','index.html','config.js','manifest.json','icon-192.png','icon-512.png'];
// Phone me rakhi copy se turant khulta hai; naya version peeche se aata hai
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>fetch(new Request(u,{cache:'reload'})).then(r=>{if(!r.ok)throw new Error(u);return c.put(u,r)})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const net=()=>fetch(new Request(u.href,{cache:'no-cache'})).then(r=>{if(r.ok){const cp=r.clone();return caches.open(C).then(c=>c.put(u.href.split('?')[0],cp)).then(()=>r)}return r});
  e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true})).then(hit=>{
    if(!hit)return net();
    e.waitUntil(net().catch(()=>{}));
    return hit;
  }));
});
// Notification: server se aayi khabar dikhana, aur dabane par sahi jagah kholna
self.addEventListener('push',e=>{
  let d={};try{const j=e.data.json();d=j.data||j.notification||{}}catch(x){}
  const n=d.n||'home';
  e.waitUntil(self.registration.showNotification(d.t||'Shree Siddhi SRN',{body:d.b||'App kholkar dekhein',icon:'icon-192.png',tag:n,renotify:true,vibrate:[200,100,200],data:{n}}));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const n=(e.notification.data||{}).n||'home';
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{
    const c=l.find(x=>x.url.startsWith(self.registration.scope));
    if(c)return c.focus().catch(()=>c).then(()=>c.postMessage({srnNx:n}));
    return self.clients.openWindow('./?n='+encodeURIComponent(n));
  }));
});
