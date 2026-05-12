import 'dotenv/config';
import express from 'express';
import session from 'express-session';
import { login, home, perfil, logout } from './controllers/authController.js';
import { requireAuth } from './middleware/authMiddleware.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(express.json());

// Configuración de sesión
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: true,
  cookie: {
    maxAge: 24 * 60 * 60 * 1000,
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production'
  }
}));

// Rutas públicas
app.post('/login', login);
app.post('/logout', logout);

// Rutas protegidas
app.get('/home', requireAuth, home);
app.get('/perfil', requireAuth, perfil);

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});