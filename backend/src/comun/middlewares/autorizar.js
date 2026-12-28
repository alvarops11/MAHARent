import { SinPermiso } from '../errores/errores.js';

// Va siempre después de autenticar; por ejemplo, autorizar('empresa').
export function autorizar(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.usuario.rol)) {
      throw new SinPermiso();
    }
    next();
  };
}
