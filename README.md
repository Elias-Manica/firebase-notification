# 🔔 Firebase Push Notifications Demo

Um projeto React + TypeScript simples para demonstrar a integração com Firebase Cloud Messaging (FCM) para notificações push web.

## 🎯 Objetivo

Este projeto foi criado para testar e entender como funciona a integração do Firebase Cloud Messaging em aplicações web, incluindo:

- ✅ Solicitação de permissão do navegador
- ✅ Registro do service worker
- ✅ Geração e exibição do token FCM
- ✅ Recebimento de notificações em primeiro plano e background
- ✅ Interface visual para acompanhar o status das notificações

## 🚀 Como executar

### Pré-requisitos

- Node.js (versão 18 ou superior)
- npm ou yarn
- Navegador moderno que suporte Service Workers e Push API

### Instalação

1. Clone o repositório:

```bash
git clone <url-do-repositorio>
cd firebase-notifications
```

2. Instale as dependências:

```bash
npm install
```

3. Execute o projeto:

```bash
npm run dev
```

4. Abra o navegador em `http://localhost:5173`

## 📱 Como testar

### 1. Primeira execução

- A aplicação mostrará o status do suporte do navegador
- Clique em "🔔 Solicitar Permissão" para habilitar notificações
- O navegador pedirá permissão - clique em "Permitir"

### 2. Após conceder permissão

- O token FCM será exibido na tela
- Você pode copiar o token clicando no botão 📋
- O service worker será registrado automaticamente
- **O testador de notificações aparecerá** com botões para testar diferentes tipos

### 3. Testando com o Testador

- **🔔 Simples**: Notificação básica de teste
- **🎉 Boas-vindas**: Notificação de boas-vindas
- **⚠️ Alerta**: Notificação de alerta com prioridade alta
- **✅ Sucesso**: Notificação de sucesso com dados customizados
- **✏️ Customizada**: Crie sua própria notificação
- **🔄 Múltiplas**: Envia 3 notificações seguidas

### 3. Testando notificações

Para testar o recebimento de notificações, você pode:

**Opção A: Usar o console do navegador**

```javascript
// Simular uma notificação em primeiro plano
const payload = {
  notification: {
    title: 'Teste de Notificação',
    body: 'Esta é uma notificação de teste!',
  },
  data: {
    url: 'https://exemplo.com',
  },
};

// Disparar o evento manualmente
window.dispatchEvent(new CustomEvent('fcm-message', { detail: payload }));
```

**Opção B: Usar ferramentas de desenvolvimento**

- Abra as DevTools (F12)
- Vá para a aba "Application" > "Service Workers"
- Clique em "Push" para simular uma notificação

## 🏗️ Estrutura do projeto

```
src/
├── firebase.ts          # Configuração do Firebase e funções FCM
├── hooks/
│   └── useNotifications.ts  # Hook personalizado para gerenciar notificações
├── components/
│   └── NotificationTester.tsx  # Componente para testar notificações
├── App.tsx              # Componente principal da aplicação
└── App.css              # Estilos da aplicação

public/
└── firebase-messaging-sw.js  # Service Worker com credenciais do Firebase

.env                     # Variáveis de ambiente (VAPID Key)
```

## 🔧 Configuração do Firebase

### 1. Configurar Variáveis de Ambiente

1. **Copie o arquivo de exemplo:**

   ```bash
   cp env.example .env
   ```

2. **Edite o arquivo `.env`** com suas configurações do Firebase:
   ```env
   VITE_FIREBASE_API_KEY=sua-api-key
   VITE_FIREBASE_AUTH_DOMAIN=seu-projeto.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=seu-projeto
   VITE_FIREBASE_STORAGE_BUCKET=seu-projeto.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
   VITE_FIREBASE_APP_ID=1:123456789:web:abcdef123456
   VITE_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX
   VITE_FIREBASE_VAPID_KEY=sua-chave-vapid
   ```

### 2. Obter Chave VAPID

1. Acesse o [Firebase Console](https://console.firebase.google.com/)
2. Vá para **Project Settings** > **Cloud Messaging**
3. Na seção **Web configuration**, clique em **Generate key pair**
4. Copie a chave VAPID gerada
5. Cole no arquivo `.env` na variável `VITE_FIREBASE_VAPID_KEY`

### 3. Service Worker

O service worker usa as credenciais do Firebase diretamente. As credenciais web do Firebase são públicas por natureza e seguras para uso no frontend.

```bash
# Executar o projeto
npm run dev
```

### Exemplo de configuração:

```typescript
const firebaseConfig = {
  apiKey: 'your-api-key-here',
  authDomain: 'your-project.firebaseapp.com',
  projectId: 'your-project-id',
  storageBucket: 'your-project.appspot.com',
  messagingSenderId: 'your-sender-id',
  appId: 'your-app-id',
};
```

## 📚 Conceitos explicados

### Service Worker

- Arquivo `firebase-messaging-sw.js` na pasta `public`
- Gerencia notificações quando o app está em background
- Deve estar na raiz do domínio para funcionar

### Token FCM

- Identificador único para cada dispositivo/navegador
- Usado para enviar notificações específicas
- Gerado automaticamente após conceder permissão

### Permissões

- `default`: Permissão ainda não foi solicitada
- `granted`: Usuário permitiu notificações
- `denied`: Usuário negou notificações

### Estados da aplicação

- **Primeiro plano**: App aberto e ativo
- **Background**: App minimizado ou em outra aba
- **Fechado**: App completamente fechado

## 🛠️ Tecnologias utilizadas

- **React 18** - Framework principal
- **TypeScript** - Tipagem estática
- **Vite** - Build tool e dev server
- **Firebase 9** - Cloud Messaging
- **CSS Grid/Flexbox** - Layout responsivo

## 🔍 Debugging

### Verificar se o Service Worker está funcionando:

1. Abra DevTools (F12)
2. Vá para Application > Service Workers
3. Verifique se o `firebase-messaging-sw.js` está registrado

### Verificar logs do FCM:

1. Abra o Console do navegador
2. Procure por mensagens relacionadas ao Firebase
3. Tokens e erros serão exibidos aqui

### Problemas comuns:

- **"Service Worker não encontrado"**: Verifique se o arquivo está em `/public/`
- **"Permissão negada"**: Usuário deve habilitar manualmente nas configurações do navegador
- **"Token não gerado"**: Verifique a configuração do Firebase e chave VAPID

## 📝 Próximos passos

Para expandir este projeto, você pode:

1. **Adicionar backend**: Criar API para enviar notificações
2. **Persistir tokens**: Salvar tokens no banco de dados
3. **Notificações customizadas**: Criar templates de notificação
4. **Analytics**: Rastrear abertura de notificações
5. **Testes**: Adicionar testes unitários e de integração

## 🤝 Contribuindo

Sinta-se à vontade para contribuir com melhorias, correções ou novas funcionalidades!

## 📄 Licença

Este projeto está sob a licença MIT.
