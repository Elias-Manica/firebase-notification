import { useNotifications } from './hooks/useNotifications';
import { NotificationTester } from './components/NotificationTester';
import './App.css';

function App() {
  const {
    isSupported,
    permission,
    token,
    isLoading,
    error,
    requestPermission,
  } = useNotifications();

  const getPermissionStatusText = () => {
    switch (permission) {
      case 'granted':
        return '✅ Concedida';
      case 'denied':
        return '❌ Negada';
      case 'default':
        return '⏳ Não solicitada';
      default:
        return '❓ Desconhecido';
    }
  };

  const getSupportStatusText = () => {
    return isSupported ? '✅ Suportado' : '❌ Não suportado';
  };

  return (
    <div className='app'>
      <header className='app-header'>
        <h1>🔔 Firebase Push Notifications</h1>
        <p>Teste de integração com Firebase Cloud Messaging</p>
      </header>

      <main className='app-main'>
        <div className='status-cards'>
          <div className='status-card'>
            <h3>Suporte do Navegador</h3>
            <p className='status-text'>{getSupportStatusText()}</p>
          </div>

          <div className='status-card'>
            <h3>Permissão de Notificações</h3>
            <p className='status-text'>{getPermissionStatusText()}</p>
          </div>
        </div>

        {!isSupported && (
          <div className='warning-card'>
            <h3>⚠️ Navegador não suportado</h3>
            <p>
              Seu navegador não suporta notificações push. Tente usar um
              navegador mais recente.
            </p>
          </div>
        )}

        {isSupported && permission === 'default' && (
          <div className='action-card'>
            <h3>🎯 Solicitar Permissão</h3>
            <p>
              Clique no botão abaixo para solicitar permissão para enviar
              notificações.
            </p>
            <button
              onClick={requestPermission}
              disabled={isLoading}
              className='primary-button'
            >
              {isLoading ? '⏳ Solicitando...' : '🔔 Solicitar Permissão'}
            </button>
          </div>
        )}

        {isSupported && permission === 'granted' && (
          <div className='success-card'>
            <h3>✅ Permissão Concedida!</h3>
            <p>Você pode receber notificações push agora.</p>

            {token && (
              <div className='token-section'>
                <h4>Token FCM:</h4>
                <div className='token-container'>
                  <code className='token-text'>{token}</code>
                  <button
                    onClick={() => navigator.clipboard.writeText(token)}
                    className='copy-button'
                    title='Copiar token'
                  >
                    📋
                  </button>
                </div>
                <p className='token-hint'>
                  Este token é único para este dispositivo e navegador. Use-o
                  para enviar notificações específicas.
                </p>
              </div>
            )}
          </div>
        )}

        {/* Testador de Notificações */}
        {isSupported && permission === 'granted' && (
          <NotificationTester token={token} />
        )}

        {isSupported && permission === 'denied' && (
          <div className='error-card'>
            <h3>❌ Permissão Negada</h3>
            <p>Você negou a permissão para notificações. Para habilitar:</p>
            <ol>
              <li>Clique no ícone de notificações na barra de endereços</li>
              <li>Selecione "Permitir"</li>
              <li>Recarregue a página</li>
            </ol>
          </div>
        )}

        {error && (
          <div className='error-card'>
            <h3>❌ Erro</h3>
            <p>{error}</p>
          </div>
        )}

        <div className='info-card'>
          <h3>📚 Como funciona</h3>
          <ul>
            <li>
              <strong>Service Worker:</strong> Gerencia notificações em
              background
            </li>
            <li>
              <strong>Token FCM:</strong> Identificador único para este
              dispositivo
            </li>
            <li>
              <strong>Permissão:</strong> Autorização do usuário para receber
              notificações
            </li>
            <li>
              <strong>Primeiro Plano:</strong> Notificações quando o app está
              aberto
            </li>
            <li>
              <strong>Background:</strong> Notificações quando o app está
              fechado
            </li>
          </ul>
        </div>
      </main>
    </div>
  );
}

export default App;
