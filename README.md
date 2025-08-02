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
├── App.tsx              # Componente principal da aplicação
└── App.css              # Estilos da aplicação

public/
└── firebase-messaging-sw.js  # Service Worker para notificações
```

## 🔧 Configuração do Firebase

**⚠️ Importante:** Este projeto usa configurações fictícias do Firebase para demonstração. Para usar em produção:

1. Crie um projeto no [Firebase Console](https://console.firebase.google.com/)
2. Adicione um app web ao projeto
3. Copie as configurações para `src/firebase.ts`
4. Gere uma chave VAPID no console do Firebase
5. Substitua a chave VAPID no código

### Exemplo de configuração real:

```typescript
const firebaseConfig = {
  apiKey: 'sua-api-key',
  authDomain: 'seu-projeto.firebaseapp.com',
  projectId: 'seu-projeto',
  storageBucket: 'seu-projeto.appspot.com',
  messagingSenderId: '123456789',
  appId: '1:123456789:web:abcdef123456',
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
