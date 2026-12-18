importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({"apiKey":"AIzaSyB_j0_kdYJknNuMDBLF4i_sU8Sd4-lvMGA","authDomain":"shaki-chat-de07b.firebaseapp.com","databaseURL":"https://shaki-chat-de07b-default-rtdb.europe-west1.firebasedatabase.app","projectId":"shaki-chat-de07b","storageBucket":"shaki-chat-de07b.firebasestorage.app","messagingSenderId":"661111183554","appId":"1:661111183554:web:b298ba736594ba3d88835b","vapidKey":"BJ7E9RaO4TibnqP_EyqRN3tmTnrBqPRhtefDJo18IAnGVpxOG-HGb8acq4I39DOQFgznfrtDwp8q5j-c3KIfxxM"});
var messaging=firebase.messaging();
messaging.onBackgroundMessage(function(payload){
  var n=payload.notification||{};
  self.registration.showNotification(n.title||'SHAKI CHAT',{body:n.body||'New message',icon:'icon.svg'});
});
self.addEventListener('notificationclick',function(e){e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(function(cs){if(cs.length)return cs[0].focus();return clients.openWindow('./');}));});
