import { useState, useEffect } from 'react';
import {
  requestNotificationPermission,
  onMessageListener,
  isNotificationSupported,
  getNotificationPermissionStatus,
} from '../firebase';

interface NotificationState {
  isSupported: boolean;
  permission: NotificationPermission;
  token: string | null;
  isLoading: boolean;
  error: string | null;
}

interface MessagePayload {
  notification?: {
    title?: string;
    body?: string;
  };
  data?: Record<string, string>;
}

export const useNotifications = () => {
  const [state, setState] = useState<NotificationState>({
    isSupported: false,
    permission: 'default',
    token: null,
    isLoading: false,
    error: null,
  });

  // Verificar suporte e status inicial
  useEffect(() => {
    const supported = isNotificationSupported();
    const permission = getNotificationPermissionStatus();

    setState((prev) => ({
      ...prev,
      isSupported: supported,
      permission,
    }));

    // Se já tem permissão, tentar obter o token
    if (supported && permission === 'granted') {
      requestToken();
    }
  }, []);

  // Escutar mensagens em primeiro plano (apenas uma vez)
  useEffect(() => {
    let isSubscribed = true;

    if (state.isSupported && state.permission === 'granted') {
      onMessageListener()
        .then((payload: MessagePayload) => {
          if (isSubscribed) {
            console.log('Mensagem recebida:', payload);
            // Aqui você pode mostrar uma notificação customizada
            // ou atualizar o estado da aplicação
          }
        })
        .catch((err) => {
          if (isSubscribed) {
            console.error('Erro ao escutar mensagens:', err);
          }
        });
    }

    // Cleanup function para evitar múltiplos listeners
    return () => {
      isSubscribed = false;
    };
  }, []); // Dependências vazias para executar apenas uma vez

  const requestToken = async () => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }));

    try {
      const token = await requestNotificationPermission();

      setState((prev) => ({
        ...prev,
        token,
        permission: getNotificationPermissionStatus(),
        isLoading: false,
      }));
    } catch (error) {
      setState((prev) => ({
        ...prev,
        error: error instanceof Error ? error.message : 'Erro desconhecido',
        isLoading: false,
      }));
    }
  };

  const requestPermission = async () => {
    await requestToken();
  };

  return {
    ...state,
    requestPermission,
  };
};
