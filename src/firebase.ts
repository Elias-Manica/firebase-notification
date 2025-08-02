import { initializeApp } from 'firebase/app';
import { getMessaging, getToken, onMessage } from 'firebase/messaging';

interface MessagePayload {
  notification?: {
    title?: string;
    body?: string;
  };
  data?: Record<string, string>;
}

// Configuração fictícia do Firebase para demonstração
// Em um projeto real, você obteria essas informações do console do Firebase
const firebaseConfig = {
  apiKey: 'demo-api-key-123456789',
  authDomain: 'demo-project.firebaseapp.com',
  projectId: 'demo-project',
  storageBucket: 'demo-project.appspot.com',
  messagingSenderId: '123456789',
  appId: '1:123456789:web:abcdef123456',
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Inicializar Firebase Cloud Messaging
export const messaging = getMessaging(app);

// Função para solicitar permissão e obter token
export const requestNotificationPermission = async (): Promise<
  string | null
> => {
  try {
    // Solicitar permissão
    const permission = await Notification.requestPermission();

    if (permission === 'granted') {
      console.log('Permissão de notificação concedida!');

      // Obter token do FCM
      const token = await getToken(messaging, {
        vapidKey: 'demo-vapid-key-123456789', // Chave VAPID fictícia
      });

      console.log('Token FCM:', token);
      return token;
    } else {
      console.log('Permissão de notificação negada');
      return null;
    }
  } catch (error) {
    console.error('Erro ao solicitar permissão:', error);
    return null;
  }
};

// Função para escutar mensagens em primeiro plano
export const onMessageListener = () => {
  return new Promise<MessagePayload>((resolve) => {
    onMessage(messaging, (payload) => {
      console.log('Mensagem recebida em primeiro plano:', payload);
      resolve(payload as MessagePayload);
    });
  });
};

// Função para verificar se as notificações são suportadas
export const isNotificationSupported = (): boolean => {
  return 'Notification' in window && 'serviceWorker' in navigator;
};

// Função para verificar o status da permissão
export const getNotificationPermissionStatus = (): NotificationPermission => {
  return Notification.permission;
};
