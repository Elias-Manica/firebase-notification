// Service Worker para Firebase Cloud Messaging
// Este arquivo deve estar na pasta public para ser acessível na raiz do domínio

importScripts(
  'https://www.gstatic.com/firebasejs/9.0.0/firebase-app-compat.js'
);
importScripts(
  'https://www.gstatic.com/firebasejs/9.0.0/firebase-messaging-compat.js'
);

// Configuração do Firebase (mesma configuração do arquivo principal)
const firebaseConfig = {
  apiKey: 'demo-api-key-123456789',
  authDomain: 'demo-project.firebaseapp.com',
  projectId: 'demo-project',
  storageBucket: 'demo-project.appspot.com',
  messagingSenderId: '123456789',
  appId: '1:123456789:web:abcdef123456',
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
    icon: '/vite.svg', // Ícone da notificação
    badge: '/vite.svg',
    data: payload.data || {},
    actions: [
      {
        action: 'open',
        title: 'Abrir',
      },
      {
        action: 'close',
        title: 'Fechar',
      },
    ],
  };

  // Mostrar a notificação
  return self.registration.showNotification(
    notificationTitle,
    notificationOptions
  );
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
