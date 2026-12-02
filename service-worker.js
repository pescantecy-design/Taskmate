// Taskmate service worker. It does not cache anything, so the app always loads the latest version.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (event) { event.waitUntil(self.clients.claim()); });
