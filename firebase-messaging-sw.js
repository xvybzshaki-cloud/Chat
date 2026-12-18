importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyB_j0_kdYJknNuMDBLF4i_sU8Sd4-lvMGA",
  authDomain: "shaki-chat-de07b.firebaseapp.com",
  databaseURL: "https://shaki-chat-de07b-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "shaki-chat-de07b",
  storageBucket: "shaki-chat-de07b.firebasestorage.app",
  messagingSenderId: "661111183554",
  appId: "1:661111183554:web:b298ba736594ba3d88835b"
});

var messaging = firebase.messaging();

messaging.onBackgroundMessage(function(payload) {
  var n = payload.notification || {};
  var title = n.title || 'SHAKI CHAT';
  var body = n.body || 'New message';
  self.registration.showNotification(title, {
    body: body,
    icon: 'icon.svg',
    badge: 'icon.svg',
    tag: 'shaki-chat',
    data: payload.data || {}
  });
});

self.addEventListener('notificationclick', function(e) {
  e.notification.close();
  e.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function(cs) {
      for (var i = 0; i < cs.length; i++) {
        if ('focus' in cs[i]) return cs[i].focus();
      }
      return clients.openWindow('./');
    })
  );
});