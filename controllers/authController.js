import { sessionStore } from '../sessions/sessionStore.js';

// POST /login
export const login = (req, res) => {
  const { usuario } = req.body;
  
  if (!usuario) {
    return res.status(400).send("El campo 'usuario' es requerido");
  }
  
  // Fase 3: Sesión única - destruir sesión previa si existe
  const sesionPrevia = sessionStore.get(usuario);
  if (sesionPrevia) {
    sesionPrevia.destroy((err) => {
      if (err) console.error("Error al destruir sesión previa:", err);
    });
  }
  
  // Guardar nueva sesión
  sessionStore.set(usuario, req.session);
  req.session.usuario = usuario;
  
  res.send(`Sesión iniciada como: ${usuario}`);
};

// GET /home
export const home = (req, res) => {
  res.send(`Bienvenido ${req.session.usuario}`);
};

// GET /perfil (Fase 4: Recuperación de sesión)
export const perfil = (req, res) => {
  res.send(`Sesión recuperada: ${req.session.usuario}`);
};

// POST /logout
export const logout = (req, res) => {
  const usuario = req.session.usuario;
  
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).send("Error al cerrar sesión");
    }
    
    if (usuario) {
      sessionStore.destroy(usuario);
    }
    
    res.send("Sesión cerrada correctamente");
  });
};