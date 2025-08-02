# 🔐 Guia de Segurança - Firebase

## ✅ **O que é Seguro (Público)**

### **Firebase Web Config**

```javascript
// Pode ficar no código - É feito para ser público
const firebaseConfig = {
  apiKey: 'AIzaSyBstfhPHiaj8d9HNV3Gpa-o3jNj3cK-N2Q',
  authDomain: 'poc-notification.firebaseapp.com',
  projectId: 'poc-notification',
  storageBucket: 'poc-notification.appspot.com',
  messagingSenderId: '708794666873',
  appId: '1:708794666873:web:5eb3a0b4cb5eb15c3ba9a8',
};
```

**Por que é seguro?**

- ✅ **Controle de acesso** é feito por regras de segurança
- ✅ **Autenticação** é feita por tokens JWT
- ✅ **Autorização** é feita por Firebase Auth
- ✅ **É feito para ser público**

## 🔒 **O que é Sensível (Protegido)**

### **VAPID Key**

```env
VITE_FIREBASE_VAPID_KEY=...
```

**Por que é sensível?**

- 🔒 **Autoriza** envio de notificações
- 🔒 **Única** para seu projeto
- 🔒 **Não deve** ser compartilhada
- 🔒 **Fica** apenas no arquivo `.env`

## 📁 **Estrutura do Projeto**

```
public/
└── firebase-messaging-sw.js  # ✅ Credenciais web (públicas)

src/
└── firebase.ts              # ✅ Usa VAPID Key do .env

.env                         # 🔒 VAPID Key (protegida)
```

## 🎯 **Resumo**

### **Pode ficar no código:**

- ✅ Firebase Web Config
- ✅ Project ID
- ✅ API Key
- ✅ Auth Domain

### **Deve ficar no .env:**

- 🔒 VAPID Key
- 🔒 Chaves privadas do servidor (se tiver)
- 🔒 Tokens de autenticação

## 🚀 **Como Funciona**

1. **Service Worker** - Usa credenciais web (públicas)
2. **Aplicação** - Usa VAPID Key do `.env` (protegida)
3. **Notificações** - Funcionam em primeiro plano e background

## 💡 **Dica**

As credenciais web do Firebase são **feitas para serem públicas**. A segurança é garantida por:

- **Regras de segurança** no Firebase
- **Autenticação** de usuários
- **Autorização** baseada em roles

---

**🎉 Seu projeto está seguro e seguindo as melhores práticas!**
