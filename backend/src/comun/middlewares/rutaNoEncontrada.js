import { NoEncontrado } from '../errores/errores.js';

// Solo se ejecuta si ninguna ruta anterior ha respondido.
export function rutaNoEncontrada(req, res, next) {
  next(new NoEncontrado('La ruta solicitada no existe.'));
}
