import { initializeApp } from 'firebase/app';
import { getMessaging, getToken, onMessage } from 'firebase/messaging';
import type { Unsubscribe } from 'firebase/messaging';

interface MessagePayload {
  notification?: {
    title?: string;
    body?: string;
  };
  data?: Record<string, string>;
}

// Extender a interface Window para incluir o listener
declare global {
  interface Window {
    firebaseMessageListener?: Unsubscribe;
  }
}

// Configuração do Firebase usando variáveis de ambiente
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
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
        vapidKey: import.meta.env.VITE_FIREBASE_VAPID_KEY,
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
    // Verificar se já existe um listener ativo
    if (window.firebaseMessageListener) {
      console.log('Listener já existe, removendo anterior...');
      window.firebaseMessageListener();
    }

    // Criar novo listener
    window.firebaseMessageListener = onMessage(messaging, (payload) => {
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
