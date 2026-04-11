import { initializeApp } from "firebase/app";
import { getMessaging, getToken, onMessage } from "firebase/messaging";

const firebaseConfig = {
    apiKey: "AIzaSyBTWxP9u-yurvaD8L2060WAjMqRxZox_JA",
    authDomain: "ecommerce-7770a.firebaseapp.com",
    projectId: "ecommerce-7770a",
    storageBucket: "ecommerce-7770a.firebasestorage.app",
    messagingSenderId: "1099447557663",
    appId: "1:1099447557663:web:c728f265153430c5117f2a",
    measurementId: "G-NFSZ755WG8"
};


const app = initializeApp(firebaseConfig);
const messaging = getMessaging(app);

export { messaging, getToken, onMessage };

export const requestPermission = async () => { const permission = await Notification.requestPermission(); if (permission === "granted") { const token = await getToken(messaging, { vapidKey: "YOUR_VAPID_KEY" }); return token; } };
export const onMessageListener = () => new Promise((resolve) => { onMessage(messaging, (payload) => { resolve(payload); }); });