self.addEventListener('fetch',e=>{
const q=e.request;
if(q.mode!=='navigate')return;
e.respondWith(fetch(q).then(r=>{if(r.ok){const c=r.clone();caches.open('v1').then(x=>x.put(q,c))}return r}).catch(()=>caches.match(q)));
});
