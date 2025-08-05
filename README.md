# Game Life - Personal Development Tracker

A modern web application for tracking your personal development journey with secure authentication.

## Features

- 🔐 **Secure Authentication**
  - Email/Password registration and login
  - Google OAuth integration
  - Firebase Authentication backend

- 🎨 **Modern UI/UX**
  - Responsive design
  - Beautiful gradient backgrounds
  - Smooth animations and transitions
  - Mobile-friendly interface

- ⚡ **Fast Development**
  - Built with React + Vite
  - Hot module replacement
  - Optimized build process

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Firebase Configuration

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select an existing one
3. Enable Authentication:
   - Go to Authentication > Sign-in method
   - Enable "Email/Password" provider
   - Enable "Google" provider
4. Get your Firebase config:
   - Go to Project Settings > General
   - Scroll down to "Your apps" section
   - Click on the web app icon or "Add app" if none exists
   - Copy the Firebase configuration object

5. Update `src/firebase.js` with your Firebase configuration:

```javascript
const firebaseConfig = {
  apiKey: "your-actual-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-actual-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "your-actual-sender-id",
  appId: "your-actual-app-id"
};
```

### 3. Run the Development Server

```bash
npm run dev
```

The application will open at `http://localhost:3000`

### 4. Build for Production

```bash
npm run build
```

## Project Structure

```
game-life/
├── src/
│   ├── components/
│   │   └── Login.jsx          # Login/Register component
│   ├── App.jsx                # Main application component
│   ├── main.jsx               # React entry point
│   ├── index.css              # Global styles
│   └── firebase.js            # Firebase configuration
├── index.html                 # HTML template
├── package.json               # Dependencies and scripts
├── vite.config.js             # Vite configuration
└── README.md                  # This file
```

## Authentication Features

### Email/Password Authentication
- User registration with email verification
- Secure password requirements (minimum 6 characters)
- Password confirmation validation
- Display name collection during registration
- Comprehensive error handling

### Google OAuth
- One-click Google sign-in
- Automatic profile information retrieval
- Seamless integration with Firebase Auth

### Security Features
- Client-side form validation
- Firebase security rules (to be configured)
- Secure session management
- Automatic token refresh

## Segurança e Controle de Versão

### Proteção de Credenciais

O projeto inclui um arquivo `.gitignore` que exclui arquivos sensíveis do controle de versão. É importante nunca enviar suas credenciais do Firebase para o GitHub.

Opções para gerenciar suas credenciais com segurança:

1. **Usar variáveis de ambiente**:
   - Crie um arquivo `.env.local` (que está no .gitignore)
   - Armazene suas chaves como `VITE_FIREBASE_API_KEY=seu-valor`
   - Acesse no código com `import.meta.env.VITE_FIREBASE_API_KEY`

2. **Configuração específica por ambiente**:
   - Mantenha diferentes configurações para desenvolvimento e produção
   - Use `.env.development.local` e `.env.production.local`

3. **Nunca comite o arquivo firebase.js com credenciais reais**
   - Considere usar um arquivo de exemplo como `firebase.example.js`
   - Instrua os desenvolvedores a criar seu próprio arquivo com suas credenciais

## Next Steps

1. **Configure Firebase Security Rules**
2. **Add Personal Development Features**:
   - Goal tracking
   - Habit monitoring
   - Progress visualization
   - Achievement system
3. **Enhanced UI Components**:
   - Dashboard
   - Profile management
   - Settings page
4. **Data Persistence**:
   - Firestore integration
   - User data synchronization

## Technologies Used

- **Frontend**: React 18, Vite
- **Authentication**: Firebase Auth
- **Styling**: CSS3 with modern features
- **Icons**: Custom SVG icons
- **Fonts**: Inter font family

## Support

If you encounter any issues during setup, please check:
1. Firebase configuration is correct
2. All dependencies are installed
3. Firebase project has the correct authentication providers enabled

For additional help, refer to the [Firebase Documentation](https://firebase.google.com/docs/auth).