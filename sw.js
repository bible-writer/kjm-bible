// 성경지도 PWA Service Worker v4.8.0 (b20261114-213: 1189장 족보 탐색기 people.html 도 오프라인으로)
// 성경지도 PWA Service Worker v4.7.0 (b20261114-18: 자료 파일은 바뀌었을 때만 받기)
// (v4.7.0) .json 자료는 cache:'no-cache' — 브라우저가 서버에 「바뀌었나?」만 묻고(ETag·Last-Modified), 그대로면 304로 끝나 다시 받지 않는다.
//   옛 사본을 내주는 일은 없다(늘 서버에 확인). map.html 은 예전처럼 no-store + ?t=.
// 성경지도 PWA Service Worker v4.6.0 (418차: map.html 중간 캐시 건너뛰기)
// [변경] 네트워크 우선 요청에 cache:'no-store'를 명시해, 서비스워커의 "네트워크 우선" 의도와
// 달리 브라우저 자체 HTTP 캐시에서 오래된 사본을 받아오던 문제를 해결함.
// (fetch()만 쓰면 서비스워커 Cache API는 우회해도 브라우저 HTTP 캐시는 그대로 거칠 수 있음)
const CACHE_NAME = 'bible-map-v4.8.0';

// 핵심 캐시 대상
const CORE_ASSETS = [
  './map.html',
  './manifest.json',
  './placeDatabase.json',
  './personDatabase.json',
  // (v4.8.0) 족보 탐색기 — 화면 · 공개 성경 본문 · 그림 라이브러리
  './people.html',
  './bible_krv.bdb.gz?v=1',
  'https://cdn.jsdelivr.net/npm/d3@7.9.0/dist/d3.min.js',
  'https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.8.0/sql-wasm.wasm',
  // CDN 라이브러리
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js',
  'https://unpkg.com/leaflet.markercluster@1.5.3/dist/MarkerCluster.css',
  'https://unpkg.com/leaflet.markercluster@1.5.3/dist/MarkerCluster.Default.css',
  'https://unpkg.com/leaflet.markercluster@1.5.3/dist/leaflet.markercluster.js',
  'https://cdn.jsdelivr.net/npm/papaparse@5.4.1/papaparse.min.js',
  'https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.8.0/sql-wasm.js',
];

// 설치: 핵심 파일 캐시 (설치 시점에도 no-store로 받아 최신 상태로 캐싱)
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async cache => {
      console.log('[SW] 핵심 파일 캐싱 중...');
      await Promise.all(CORE_ASSETS.map(async url => {
        try {
          const res = await fetch(url, { cache: 'no-store' });
          if (res.ok) await cache.put(url, res);
        } catch (e) {
          console.warn('[SW] 캐싱 실패(무시하고 진행):', url, e);
        }
      }));
    }).then(() => self.skipWaiting())
  );
});

// 활성화: 이전 버전 캐시 삭제
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(k => k.startsWith('bible-map-') && k !== CACHE_NAME).map(k => {   // (2026-09-24) 같은 사이트의 ISBE 앱 캐시(isbe-app-*)는 건드리지 않는다
          console.log('[SW] 이전 캐시 삭제:', k);
          return caches.delete(k);
        })
      )
    ).then(() => self.clients.claim())
  );
});

// 요청 처리: 네트워크 우선, 실패 시 캐시
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);

  // 외부 API 요청(번역 프록시, 구글 번역 등)은 서비스워커가 건드리지 않는다
  // — 리다이렉트/CORS 응답을 SW가 잘못 처리하면 "Failed to fetch"가 남
  if (url.hostname.includes('script.google.com') ||
      url.hostname.includes('translate.googleapis.com') ||
      url.hostname.includes('translate.google.com') ||
      url.hostname.includes('clients5.google.com') ||
      url.hostname.includes('googleapis.com/drive') ||
      url.hostname.includes('www.googleapis.com')) {
    return; // 브라우저가 직접 처리
  }

  // placeDatabase.json, personDatabase.json은 항상 네트워크 우선 (업데이트 반영), 브라우저 캐시도 우회
  if (url.pathname.endsWith('placeDatabase.json') || url.pathname.endsWith('personDatabase.json')) {
    event.respondWith(
      fetch(event.request, { cache: 'no-cache' }).then(response => {
        const clone = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        return response;
      }).catch(() => caches.match(event.request))
    );
    return;
  }

  // 지도 타일은 캐시 우선 (오프라인 지원) — 타일은 자주 안 바뀌므로 그대로 유지
  if (url.hostname.includes('tile.openstreetmap.org') ||
      url.hostname.includes('server.arcgisonline.com') ||
      url.hostname.includes('basemaps.cartocdn.com')) {
    event.respondWith(
      caches.match(event.request).then(cached => {
        if (cached) return cached;
        return fetch(event.request).then(response => {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
          return response;
        });
      })
    );
    return;
  }

  // (418차) map.html 은 주소 끝에 ?t=… 를 붙여 받는다 — GitHub Pages 중간 캐시(약 10분)가 옛 판을 내주는 것을 건너뜀.
  //   ISBE 앱(isbe_sw.js)에서 쓰던 방법과 같음. 캐시에는 깨끗한 주소로 넣어 오프라인 때 꺼낸다.
  if (event.request.method === 'GET' && url.origin === location.origin &&
      (event.request.mode === 'navigate' || url.pathname.endsWith('/map.html') || url.pathname.endsWith('/'))) {
    const fresh = new URL(url); fresh.searchParams.set('t', Date.now());
    const clean = url.origin + url.pathname;
    event.respondWith(
      fetch(fresh.toString(), { cache: 'no-store' }).then(r => {
        if (r.ok) { const c = r.clone(); caches.open(CACHE_NAME).then(ca => ca.put(clean, c)); }
        return r.ok ? r : caches.match(clean).then(m => m || r);
      }).catch(() => caches.match(clean).then(m => m || (url.pathname.endsWith('/people.html') ? new Response('<meta charset="utf-8"><p style="font-family:sans-serif;padding:20px">족보 탐색기는 인터넷에 한 번 연결해 열어 두어야 오프라인에서 볼 수 있습니다.</p>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } }) : caches.match('./map.html'))))
    );
    return;
  }

  // 일반 요청: 네트워크 → 캐시 폴백
  // cache:'no-store'로 브라우저 자체 HTTP 캐시까지 우회해서, "고쳤는데 안 바뀐다" 문제를 방지
  event.respondWith(
    fetch(event.request, { cache: url.pathname.endsWith('.json') ? 'no-cache' : 'no-store' }).then(response => {
      if (response.ok && event.request.method === 'GET') {
        const clone = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
      }
      return response;
    }).catch(() => caches.match(event.request))
  );
});