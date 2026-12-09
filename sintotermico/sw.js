const C='sintotermico-v1';
const FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png',
 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js',
 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(FILES.map(f=>c.add(f).catch(()=>{})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET')return;
  if(u.hostname.endsWith('googleapis.com')&&u.pathname.includes('Firestore'))return;
  if(e.request.mode==='navigate'){
    e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put('index.html',cp));return r}).catch(()=>caches.match('index.html')));return;
  }
  e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(r=>{
    if(r.ok&&(u.origin===location.origin||u.hostname==='www.gstatic.com'||u.hostname.includes('fonts.')))
      {const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}
    return r})));
});
