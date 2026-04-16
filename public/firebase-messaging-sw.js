importScripts("https://www.gstatic.com/firebasejs/9.6.10/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/9.6.10/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyBTWxP9u-yurvaD8L2060WAjMqRxZox_JA",
  authDomain: "ecommerce-7770a.firebaseapp.com",
  projectId: "ecommerce-7770a",
  storageBucket: "ecommerce-7770a.firebasestorage.app",
  messagingSenderId: "1099447557663",
  appId: "1:1099447557663:web:c728f265153430c5117f2a",
  measurementId: "G-NFSZ755WG8"
});

const host = "http://127.0.0.1:8000";
const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log("Background message received:", payload);

  const notificationTitle = payload.notification.title;
  const notificationOptions = { body: payload.notification.body, data: payload.data, icon: host +'/' + payload.notification.image };
  self.registration.showNotification(notificationTitle, notificationOptions);
  console.log('image' + host +'/' + payload.notification.image);
  
});

self.addEventListener('notificationclick', function (event) {
  event.notification.close();


  const link = event.notification.data?.link;

  if (host + link) {
    event.waitUntil(
      clients.openWindow(link)
    );
  }
});
