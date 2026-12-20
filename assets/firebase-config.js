// কেন্দ্রীয় লগইন (Firebase) এর কনফিগারেশন।
// Firebase কনসোল → Project settings → General → Your apps → Web app থেকে মানগুলো নিয়ে নিচে বসান (README-র ২গ অংশ দেখুন)।
// apiKey গোপন তথ্য নয়; নিরাপত্তা আসে Authentication ও Firestore rules থেকে।
// ফাঁকা থাকলে অ্যাপ "স্থানীয় মোডে" চলে (প্রতি ব্রাউজারে আলাদা এডমিন)।
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyDZUh-9-tg12NUWQ4SA98zRrBqib2IZ4Vs",
  authDomain: "krishok-lottery.firebaseapp.com",
  projectId: "krishok-lottery",
  appId: "1:444478096532:web:fb82f15b643293f1b4e081"
};
window.CLOUD = !!(window.FIREBASE_CONFIG.apiKey && window.FIREBASE_CONFIG.projectId);
