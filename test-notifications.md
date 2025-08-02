# 🧪 Guia de Teste de Notificações

Este arquivo contém exemplos práticos para testar as notificações push do Firebase.

## 📋 Pré-requisitos

1. ✅ Projeto rodando em `http://localhost:5173`
2. ✅ Permissão de notificações concedida
3. ✅ Token FCM copiado da interface

## 🔧 Teste 1: Notificação em Primeiro Plano

Quando o app está aberto e ativo, você pode simular uma notificação usando o console do navegador:

```javascript
// Abra o console do navegador (F12) e execute:

// Simular payload de notificação
const testPayload = {
  notification: {
    title: '🎉 Teste de Notificação!',
    body: 'Esta é uma notificação de teste em primeiro plano.',
  },
  data: {
    url: 'https://exemplo.com',
    timestamp: new Date().toISOString(),
  },
};

// Disparar evento customizado
window.dispatchEvent(
  new CustomEvent('fcm-message', {
    detail: testPayload,
  })
);

console.log('✅ Notificação de teste enviada!');
```

## 🔧 Teste 2: Notificação em Background

Para testar notificações quando o app está minimizado:

1. **Minimize o navegador** ou abra outra aba
2. **Abra o console** em uma nova aba
3. **Execute o código** de teste (mesmo do teste 1)
4. **Volte para o app** - você deve ver a notificação

## 🔧 Teste 3: Usando Service Worker

Para testar diretamente o service worker:

```javascript
// No console do navegador:

// Verificar se o service worker está registrado
navigator.serviceWorker.getRegistrations().then((registrations) => {
  console.log('Service Workers registrados:', registrations);
});

// Enviar mensagem para o service worker
navigator.serviceWorker.controller?.postMessage({
  type: 'TEST_NOTIFICATION',
  payload: {
    notification: {
      title: '🔔 Teste via Service Worker',
      body: 'Esta notificação foi enviada diretamente para o SW!',
    },
  },
});
```

## 🔧 Teste 4: Simular Erros

Para testar o tratamento de erros:

```javascript
// Simular erro de permissão
Notification.requestPermission = () =>
  Promise.reject(new Error('Erro simulado'));

// Simular erro de token
const originalGetToken = firebase.messaging().getToken;
firebase.messaging().getToken = () =>
  Promise.reject(new Error('Erro ao gerar token'));
```

## 🔧 Teste 5: Teste de Performance

Para verificar se as notificações estão funcionando sem impactar a performance:

```javascript
// Medir tempo de resposta
console.time('notification-test');

const payload = {
  notification: {
    title: '⚡ Teste de Performance',
    body: 'Verificando velocidade de resposta...',
  },
};

window.dispatchEvent(new CustomEvent('fcm-message', { detail: payload }));

console.timeEnd('notification-test');
```

## 🔧 Teste 6: Diferentes Tipos de Conteúdo

Teste notificações com diferentes tipos de conteúdo:

```javascript
// Notificação com emoji
const emojiNotification = {
  notification: {
    title: '🎨 Notificação Colorida',
    body: '✨ Esta notificação tem emojis! 🚀',
  },
};

// Notificação com link
const linkNotification = {
  notification: {
    title: '🔗 Notificação com Link',
    body: 'Clique para abrir o link',
  },
  data: {
    url: 'https://google.com',
    action: 'open_url',
  },
};

// Notificação com dados customizados
const customNotification = {
  notification: {
    title: '📊 Dados Customizados',
    body: 'Esta notificação tem dados extras',
  },
  data: {
    userId: '12345',
    messageType: 'alert',
    priority: 'high',
    timestamp: Date.now().toString(),
  },
};

// Enviar todas
[emojiNotification, linkNotification, customNotification].forEach(
  (payload, index) => {
    setTimeout(() => {
      window.dispatchEvent(new CustomEvent('fcm-message', { detail: payload }));
      console.log(`✅ Notificação ${index + 1} enviada`);
    }, index * 2000); // Enviar a cada 2 segundos
  }
);
```

## 🔧 Teste 7: Teste de Responsividade

Para testar se as notificações funcionam em diferentes tamanhos de tela:

1. **Abra as DevTools** (F12)
2. **Ative o modo responsivo** (ícone de dispositivo)
3. **Teste em diferentes resoluções**:
   - Mobile (375px)
   - Tablet (768px)
   - Desktop (1024px+)
4. **Envie notificações** em cada resolução

## 🔧 Teste 8: Teste de Acessibilidade

Para verificar se as notificações são acessíveis:

```javascript
// Verificar se as notificações suportam leitores de tela
const accessibleNotification = {
  notification: {
    title: '♿ Notificação Acessível',
    body: 'Esta notificação foi projetada para ser acessível',
  },
  data: {
    ariaLabel: 'Notificação de teste para leitores de tela',
    priority: 'high',
  },
};

window.dispatchEvent(
  new CustomEvent('fcm-message', { detail: accessibleNotification })
);
```

## 🐛 Debugging

### Verificar logs do Firebase:

```javascript
// Habilitar logs detalhados
localStorage.setItem('firebase:debug', '*');

// Verificar status do messaging
console.log('Messaging status:', firebase.messaging().isSupported());
```

### Verificar Service Worker:

```javascript
// Verificar se o SW está ativo
navigator.serviceWorker.ready.then((registration) => {
  console.log('SW ativo:', registration.active);
});

// Verificar mensagens do SW
navigator.serviceWorker.addEventListener('message', (event) => {
  console.log('Mensagem do SW:', event.data);
});
```

### Verificar Token:

```javascript
// Verificar token atual
firebase
  .messaging()
  .getToken()
  .then((token) => {
    console.log('Token atual:', token);
  })
  .catch((error) => {
    console.error('Erro ao obter token:', error);
  });
```

## 📝 Notas Importantes

- ⚠️ **HTTPS obrigatório**: Em produção, as notificações só funcionam em HTTPS
- ⚠️ **Service Worker**: Deve estar na raiz do domínio (`/firebase-messaging-sw.js`)
- ⚠️ **Permissões**: O usuário deve conceder permissão explicitamente
- ⚠️ **Navegadores**: Funciona melhor em Chrome, Firefox, Safari e Edge modernos

## 🎯 Próximos Passos

Após testar localmente, você pode:

1. **Configurar Firebase real** com suas credenciais
2. **Criar backend** para enviar notificações
3. **Implementar analytics** para rastrear abertura
4. **Adicionar testes automatizados**
5. **Deploy em produção** com HTTPS

---

**💡 Dica**: Mantenha o console do navegador aberto durante os testes para ver logs e erros em tempo real!
