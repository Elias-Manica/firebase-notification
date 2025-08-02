# 🏗️ Fluxo Completo - Aplicação Real com Notificações

## 📋 **Arquitetura da Aplicação**

```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│  Frontend   │    │     BFF     │    │   Serviço   │    │   Firebase  │
│  (React)    │◄──►│  (Backend)  │◄──►│Notificações │◄──►│   Cloud     │
│             │    │             │    │             │    │ Messaging   │
└─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
       │                   │                   │                   │
       │                   │                   │                   │
       ▼                   ▼                   ▼                   ▼
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│ Service     │    │   Banco de  │    │   Banco de  │    │   Tokens    │
│ Worker      │    │   Dados     │    │   Dados     │    │   FCM       │
│ (Browser)   │    │  (Users)    │    │(Notif.)     │    │ (Firebase)  │
└─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
```

## 🔄 **Fluxo Completo Passo a Passo**

### **1. Registro do Usuário (Primeira Vez)**

#### **Frontend → BFF**

```javascript
// 1. Usuário faz login
const user = await login(email, password);

// 2. Solicitar permissão de notificações
const permission = await Notification.requestPermission();

if (permission === 'granted') {
  // 3. Obter token FCM
  const token = await getToken(messaging, {
    vapidKey: 'sua-vapid-key',
  });

  // 4. Enviar token para o BFF
  await fetch('/api/notifications/register', {
    method: 'POST',
    headers: { Authorization: `Bearer ${userToken}` },
    body: JSON.stringify({
      fcmToken: token,
      deviceInfo: {
        userAgent: navigator.userAgent,
        platform: navigator.platform,
      },
    }),
  });
}
```

#### **BFF → Banco de Dados**

```sql
-- Tabela: user_notifications
INSERT INTO user_notifications (
  user_id,
  fcm_token,
  device_info,
  is_active,
  created_at
) VALUES (
  'user123',
  'fcm-token-abc123',
  '{"userAgent": "...", "platform": "..."}',
  true,
  NOW()
);
```

### **2. Envio de Notificação (Qualquer Serviço)**

#### **Serviço → BFF**

```javascript
// Qualquer serviço quer enviar notificação
await fetch('/api/notifications/send', {
  method: 'POST',
  headers: { Authorization: 'Bearer serviceToken' },
  body: JSON.stringify({
    userId: 'user123',
    title: 'Novo pedido!',
    body: 'Seu pedido #123 foi confirmado',
    data: {
      orderId: '123',
      type: 'order_confirmation',
    },
    image: 'https://cdn.exemplo.com/order-icon.png',
  }),
});
```

#### **BFF → Serviço de Notificações**

```javascript
// BFF processa e envia para serviço de notificações
const notification = {
  userId: 'user123',
  title: 'Novo pedido!',
  body: 'Seu pedido #123 foi confirmado',
  data: { orderId: '123', type: 'order_confirmation' },
  image: 'https://cdn.exemplo.com/order-icon.png',
  priority: 'high',
  scheduledAt: null, // Envio imediato
};

await notificationService.send(notification);
```

#### **Serviço de Notificações → Firebase**

```javascript
// Serviço de notificações busca tokens e envia
class NotificationService {
  async send(notification) {
    // 1. Buscar tokens do usuário
    const tokens = await this.getUserTokens(notification.userId);

    // 2. Enviar para Firebase
    const messages = tokens.map((token) => ({
      token: token.fcmToken,
      notification: {
        title: notification.title,
        body: notification.body,
        image: notification.image,
      },
      data: notification.data,
      android: { priority: notification.priority },
      apns: { headers: { 'apns-priority': '10' } },
    }));

    // 3. Enviar em lote
    const response = await admin.messaging().sendAll(messages);

    // 4. Salvar histórico
    await this.saveNotificationHistory(notification, response);
  }
}
```

#### **Firebase → Frontend**

```javascript
// Service Worker recebe e mostra notificação
messaging.onBackgroundMessage((payload) => {
  const notificationTitle = payload.notification?.title;
  const notificationOptions = {
    body: payload.notification?.body,
    icon: payload.notification?.image,
    data: payload.data,
  };

  return self.registration.showNotification(
    notificationTitle,
    notificationOptions
  );
});
```

## 🗄️ **Estrutura do Banco de Dados**

### **Tabela: users**

```sql
CREATE TABLE users (
  id VARCHAR(36) PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### **Tabela: user_notifications**

```sql
CREATE TABLE user_notifications (
  id VARCHAR(36) PRIMARY KEY,
  user_id VARCHAR(36) NOT NULL,
  fcm_token VARCHAR(500) NOT NULL,
  device_info JSON,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  FOREIGN KEY (user_id) REFERENCES users(id)
);
```

### **Tabela: notifications_history**

```sql
CREATE TABLE notifications_history (
  id VARCHAR(36) PRIMARY KEY,
  user_id VARCHAR(36) NOT NULL,
  title VARCHAR(255) NOT NULL,
  body TEXT,
  data JSON,
  image_url VARCHAR(500),
  status ENUM('sent', 'delivered', 'failed') DEFAULT 'sent',
  sent_at TIMESTAMP DEFAULT NOW(),
  delivered_at TIMESTAMP NULL,
  FOREIGN KEY (user_id) REFERENCES users(id)
);
```

## 🔧 **Responsabilidades de Cada Camada**

### **Frontend (React)**

- ✅ **Solicitar permissão** de notificações
- ✅ **Obter token FCM** do Firebase
- ✅ **Enviar token** para o BFF
- ✅ **Receber notificações** em primeiro plano
- ✅ **Service Worker** para notificações em background

### **BFF (Backend for Frontend)**

- ✅ **Autenticar usuário** e validar tokens
- ✅ **Salvar tokens FCM** no banco
- ✅ **Receber solicitações** de notificação
- ✅ **Encaminhar** para serviço de notificações
- ✅ **Retornar respostas** para frontend

### **Serviço de Notificações**

- ✅ **Gerenciar tokens** dos usuários
- ✅ **Enviar notificações** para Firebase
- ✅ **Salvar histórico** de envios
- ✅ **Retry logic** para falhas
- ✅ **Analytics** e métricas

### **Firebase Cloud Messaging**

- ✅ **Distribuir notificações** para dispositivos
- ✅ **Gerenciar tokens** FCM
- ✅ **Entregar** notificações push

## 📊 **Exemplo de Implementação**

### **Frontend - Hook de Notificações**

```javascript
export const useNotifications = () => {
  const [token, setToken] = useState(null);

  const registerForNotifications = async () => {
    // 1. Solicitar permissão
    const permission = await Notification.requestPermission();

    if (permission === 'granted') {
      // 2. Obter token
      const fcmToken = await getToken(messaging, { vapidKey });

      // 3. Enviar para BFF
      await api.post('/notifications/register', { fcmToken });

      setToken(fcmToken);
    }
  };

  return { token, registerForNotifications };
};
```

### **BFF - Endpoint de Registro**

```javascript
app.post('/api/notifications/register', auth, async (req, res) => {
  const { fcmToken, deviceInfo } = req.body;
  const userId = req.user.id;

  // Salvar token no banco
  await db.query(
    `
    INSERT INTO user_notifications (user_id, fcm_token, device_info)
    VALUES ($1, $2, $3)
    ON CONFLICT (user_id, fcm_token) 
    DO UPDATE SET updated_at = NOW()
  `,
    [userId, fcmToken, deviceInfo]
  );

  res.json({ success: true });
});
```

### **Serviço de Notificações**

```javascript
class NotificationService {
  async sendToUser(userId, notification) {
    // 1. Buscar tokens
    const tokens = await this.getUserTokens(userId);

    // 2. Preparar mensagens
    const messages = tokens.map((token) => ({
      token: token.fcmToken,
      notification: {
        title: notification.title,
        body: notification.body,
        image: notification.image,
      },
      data: notification.data,
    }));

    // 3. Enviar
    const response = await admin.messaging().sendAll(messages);

    // 4. Salvar histórico
    await this.saveHistory(userId, notification, response);

    return response;
  }
}
```

## 🎯 **Vantagens desta Arquitetura**

### **Segurança**

- ✅ **Tokens protegidos** no backend
- ✅ **Autenticação** em todas as camadas
- ✅ **Validação** de dados

### **Escalabilidade**

- ✅ **Serviço independente** de notificações
- ✅ **Banco otimizado** para notificações
- ✅ **Retry automático** para falhas

### **Monitoramento**

- ✅ **Histórico completo** de envios
- ✅ **Métricas** de entrega
- ✅ **Analytics** de engajamento

### **Flexibilidade**

- ✅ **Múltiplos dispositivos** por usuário
- ✅ **Notificações agendadas**
- ✅ **Templates** personalizados

---

**🚀 Esta arquitetura suporta aplicações em produção com milhares de usuários!**
