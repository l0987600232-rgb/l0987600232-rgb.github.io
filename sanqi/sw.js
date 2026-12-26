/* 舊網址的離線程式換成這個：開頁面一律走網路（看到帶路頁）；還在玩的那一場，繼續用已經存好的檔案 */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||q.mode==='navigate'||!q.url.startsWith(self.registration.scope)||/\/(go|sw)\.js/.test(q.url))return;e.respondWith(caches.match(q,{ignoreSearch:true}).then(r=>r||fetch(q)))});
