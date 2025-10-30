// Service Worker para Passwords Under Pressure
const CACHE_NAME = 'password-tool-v1.2';
const urlsToCache = [
  './',
  './index.html',
  './style.css',
  './script.js', 
  './translations.js',
  './advanced-simulator.js',
  './manifest.json'
];

// Instalación - Cache recursos esenciales
self.addEventListener('install', event => {
  console.log('Service Worker installing...');
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
      .then(() => self.skipWaiting())
  );
});

// Activar - Limpiar caches viejos
self.addEventListener('activate', event => {
  console.log('Service Worker activating...');
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            console.log('Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch - Servir desde cache o network
self.addEventListener('fetch', event => {
  // Solo cacheamos recursos locales
  if (!event.request.url.startsWith('http') || 
      !event.request.url.includes(location.hostname)) {
    return;
  }

  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Devuelve cache si existe
        if (response) {
          return response;
        }

        // Clona la request
        const fetchRequest = event.request.clone();

        return fetch(fetchRequest).then(response => {
          // Verifica respuesta válida
          if (!response || response.status !== 200 || response.type !== 'basic') {
            return response;
          }

          // Clona la respuesta
          const responseToCache = response.clone();

          // Cachea la nueva respuesta
          caches.open(CACHE_NAME)
            .then(cache => {
              cache.put(event.request, responseToCache);
            });

          return response;
        });
      })
  );
});
