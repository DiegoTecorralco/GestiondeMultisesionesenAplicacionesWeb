// Almacenamiento temporal de sesiones activas (en memoria)
const sesionesActivas = {};

export const sessionStore = {
  get: (usuario) => sesionesActivas[usuario],
  
  set: (usuario, session) => {
    sesionesActivas[usuario] = session;
  },
  
  destroy: (usuario) => {
    if (sesionesActivas[usuario]) {
      delete sesionesActivas[usuario];
    }
  },
  
  exists: (usuario) => !!sesionesActivas[usuario]
};