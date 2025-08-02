import { useState } from 'react';

interface NotificationTesterProps {
  token: string | null;
}

export const NotificationTester = ({ token }: NotificationTesterProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [lastNotification, setLastNotification] = useState<string>('');
  const [debugInfo, setDebugInfo] = useState<string>('');

  const showNotification = async (
    title: string,
    body: string,
    data?: Record<string, string>
  ) => {
    console.log('🔍 Tentando mostrar notificação:', { title, body, data });

    if (!('Notification' in window)) {
      const error = 'Este navegador não suporta notificações!';
      console.error(error);
      setDebugInfo(error);
      alert(error);
      return;
    }

    if (Notification.permission !== 'granted') {
      const error = 'Permissão de notificação não concedida!';
      console.error(error);
      setDebugInfo(error);
      alert(error);
      return;
    }

    try {
      console.log('✅ Criando notificação...');

      const notification = new Notification(title, {
        body,
        icon: data?.image || '/vite.svg', // Usa imagem dos dados ou fallback
        badge: data?.image || '/vite.svg', // Usa imagem dos dados ou fallback
        data,
        requireInteraction: true, // Mantém a notificação visível até clicar
        silent: false, // Permite som
      });

      console.log('✅ Notificação criada:', notification);

      notification.onclick = () => {
        console.log('🖱️ Notificação clicada!');
        window.focus();
        notification.close();
      };

      notification.onshow = () => {
        console.log('👁️ Notificação exibida!');
        setDebugInfo('Notificação exibida com sucesso!');
      };

      notification.onerror = (error) => {
        console.error('❌ Erro na notificação:', error);
        setDebugInfo(`Erro na notificação: ${error}`);
      };

      notification.onclose = () => {
        console.log('❌ Notificação fechada');
      };

      setLastNotification(`${title}: ${body}`);

      // Não auto-close para debug
      // setTimeout(() => {
      //   notification.close();
      // }, 5000);
    } catch (error) {
      console.error('❌ Erro ao mostrar notificação:', error);
      setDebugInfo(`Erro ao mostrar notificação: ${error}`);
      alert('Erro ao mostrar notificação!');
    }
  };

  const testNotification = async (type: string) => {
    setIsLoading(true);
    setDebugInfo('Iniciando teste...');

    try {
      switch (type) {
        case 'simple':
          await showNotification(
            '🔔 Notificação Simples',
            'Esta é uma notificação de teste simples!'
          );
          break;

        case 'welcome':
          await showNotification(
            '🎉 Bem-vindo!',
            'Obrigado por testar nossas notificações push!'
          );
          break;

        case 'alert':
          await showNotification(
            '⚠️ Alerta Importante',
            'Esta é uma notificação de alerta com prioridade alta.',
            { priority: 'high', type: 'alert' }
          );
          break;

        case 'success':
          await showNotification(
            '✅ Sucesso!',
            'Operação realizada com sucesso!',
            { type: 'success', timestamp: Date.now().toString() }
          );
          break;

        case 'custom': {
          const customTitle =
            prompt('Digite o título da notificação:') ||
            'Notificação Customizada';
          const customBody =
            prompt('Digite o corpo da notificação:') ||
            'Esta é uma notificação customizada!';
          await showNotification(customTitle, customBody);
          break;
        }

        case 'with-image': {
          await showNotification(
            '🖼️ Notificação com Imagem',
            'Esta notificação tem uma imagem personalizada!',
            {
              image: 'https://cdn.arcotech.io/iris-ds/brand/sas/icon.svg',
              type: 'image-notification',
            }
          );
          break;
        }

        default:
          break;
      }
    } catch (error) {
      console.error('Erro no teste:', error);
      setDebugInfo(`Erro no teste: ${error}`);
    } finally {
      setIsLoading(false);
    }
  };

  const copyToken = () => {
    if (token) {
      navigator.clipboard.writeText(token);
      alert('Token copiado para a área de transferência!');
    }
  };

  const testMultipleNotifications = async () => {
    setIsLoading(true);
    setDebugInfo('Enviando múltiplas notificações...');

    const notifications = [
      { title: '🔔 Notificação 1', body: 'Primeira notificação de teste' },
      { title: '📱 Notificação 2', body: 'Segunda notificação de teste' },
      { title: '🎯 Notificação 3', body: 'Terceira notificação de teste' },
    ];

    for (let i = 0; i < notifications.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 1000)); // Delay de 1 segundo
      await showNotification(notifications[i].title, notifications[i].body);
    }

    setIsLoading(false);
  };

  const checkNotificationSupport = () => {
    const support = {
      notification: 'Notification' in window,
      permission: Notification.permission,
      serviceWorker: 'serviceWorker' in navigator,
      token: !!token,
    };

    console.log('🔍 Suporte a notificações:', support);
    setDebugInfo(`Suporte: ${JSON.stringify(support, null, 2)}`);
  };

  if (!token) {
    return (
      <div className='warning-card'>
        <h3>⚠️ Token não disponível</h3>
        <p>
          Você precisa conceder permissão de notificações primeiro para testar.
        </p>
      </div>
    );
  }

  return (
    <div className='notification-tester'>
      <div className='tester-header'>
        <h3>🧪 Testador de Notificações</h3>
        <p>
          Clique nos botões abaixo para testar diferentes tipos de notificações
        </p>
      </div>

      <div className='test-buttons'>
        <button
          onClick={() => testNotification('simple')}
          disabled={isLoading}
          className='test-button simple'
        >
          🔔 Simples
        </button>

        <button
          onClick={() => testNotification('welcome')}
          disabled={isLoading}
          className='test-button welcome'
        >
          🎉 Boas-vindas
        </button>

        <button
          onClick={() => testNotification('alert')}
          disabled={isLoading}
          className='test-button alert'
        >
          ⚠️ Alerta
        </button>

        <button
          onClick={() => testNotification('success')}
          disabled={isLoading}
          className='test-button success'
        >
          ✅ Sucesso
        </button>

        <button
          onClick={() => testNotification('custom')}
          disabled={isLoading}
          className='test-button custom'
        >
          ✏️ Customizada
        </button>

        <button
          onClick={() => testNotification('with-image')}
          disabled={isLoading}
          className='test-button image'
        >
          🖼️ Com Imagem
        </button>

        <button
          onClick={testMultipleNotifications}
          disabled={isLoading}
          className='test-button multiple'
        >
          🔄 Múltiplas
        </button>
      </div>

      <div className='tester-actions'>
        <button
          onClick={copyToken}
          className='copy-token-button'
          title='Copiar token FCM'
        >
          📋 Copiar Token
        </button>

        <button
          onClick={checkNotificationSupport}
          className='debug-button'
          title='Verificar suporte'
        >
          🔍 Debug
        </button>
      </div>

      {debugInfo && (
        <div className='debug-info'>
          <h4>🐛 Debug Info:</h4>
          <pre>{debugInfo}</pre>
        </div>
      )}

      {lastNotification && (
        <div className='last-notification'>
          <h4>📝 Última notificação:</h4>
          <p>{lastNotification}</p>
        </div>
      )}

      {isLoading && (
        <div className='loading-indicator'>
          <p>⏳ Enviando notificação...</p>
        </div>
      )}

      <div className='tester-info'>
        <h4>💡 Dicas:</h4>
        <ul>
          <li>
            As notificações aparecem no canto superior direito quando o app está
            aberto
          </li>
          <li>Elas aparecem no canto inferior direito quando minimizado</li>
          <li>Clique nas notificações para focar no app</li>
          <li>Use "Debug" para verificar o suporte do navegador</li>
          <li>Abra o console (F12) para ver logs detalhados</li>
        </ul>
      </div>
    </div>
  );
};
