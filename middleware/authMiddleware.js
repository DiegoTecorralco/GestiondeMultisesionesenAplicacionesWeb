// Middleware para verificar si hay sesión activa
export const requireAuth = (req, res, next) => {
  if (req.session.usuario) {
    next();
  } else {
    res.status(401).send("Acceso denegado");
  }
};