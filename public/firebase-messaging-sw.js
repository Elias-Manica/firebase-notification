// Service Worker para Firebase Cloud Messaging
// Este arquivo usa as credenciais reais do Firebase

importScripts(
  'https://www.gstatic.com/firebasejs/9.0.0/firebase-app-compat.js'
);
importScripts(
  'https://www.gstatic.com/firebasejs/9.0.0/firebase-messaging-compat.js'
);

// Configuração do Firebase com credenciais reais
const firebaseConfig = {
  apiKey: 'AIzaSyBstfhPHiaj8d9HNV3Gpa-o3jNj3cK-N2Q',
  authDomain: 'poc-notification-firebas-457d3.firebaseapp.com',
  projectId: 'poc-notification-firebas-457d3',
  storageBucket: 'poc-notification-firebas-457d3.firebasestorage.app',
  messagingSenderId: '708794666873',
  appId: '1:708794666873:web:5eb3a0b4cb5eb15c3ba9a8',
  measurementId: 'G-YNRJQMS0ZC',
};

// Inicializar Firebase no service worker
firebase.initializeApp(firebaseConfig);

// Obter instância do messaging
const messaging = firebase.messaging();

// Função para mostrar notificação quando o app está em background
messaging.onBackgroundMessage((payload) => {
  console.log('Mensagem recebida em background:', payload);

  const notificationTitle = payload.notification?.title || 'Nova notificação';
  const notificationOptions = {
    body: payload.notification?.body || 'Você tem uma nova mensagem!',
    icon: payload.notification?.image || '/vite.svg', // Usa imagem da notificação ou fallback
    badge: payload.notification?.image || '/vite.svg', // Usa imagem da notificação ou fallback
    image: payload.notification?.image, // Imagem grande da notificação
    data: payload.data || {},
    tag: 'firebase-notification', // Tag para evitar duplicatas
    requireInteraction: false, // Não requer interação
  };

  // Verificar se já existe uma notificação com a mesma tag
  self.registration.getNotifications().then((notifications) => {
    const existingNotification = notifications.find(
      (n) => n.tag === 'firebase-notification'
    );
    if (existingNotification) {
      console.log('Notificação já existe, atualizando...');
      existingNotification.close();
    }

    // Mostrar a notificação
    return self.registration.showNotification(
      notificationTitle,
      notificationOptions
    );
  });
});

// Listener para cliques na notificação
self.addEventListener('notificationclick', (event) => {
  console.log('Notificação clicada:', event);

  event.notification.close();

  if (event.action === 'open') {
    // Abrir a aplicação quando a notificação for clicada
    event.waitUntil(clients.openWindow('/'));
  }
});

// Listener para quando o service worker é instalado
self.addEventListener('install', (event) => {
  console.log('Service Worker instalado');
});

// Listener para quando o service worker é ativado
self.addEventListener('activate', (event) => {
  console.log('Service Worker ativado');
});
