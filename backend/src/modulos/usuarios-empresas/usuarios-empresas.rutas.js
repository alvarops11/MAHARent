import { Router } from 'express';

export const rutasUsuariosEmpresas = Router();

// AQUÍ VA LA ALV-02 (#129): perfil del usuario y datos de su empresa (T-09, apartado 8.2).
//
// La web ya llama a estas rutas desde frontend/js/api/usuarios.js (MAN-04). Las usan los perfiles
// (MAN-06, #139) y el panel de empresa (MAN-07, #140).
//
// GET   /users/me      { id, email, rol, nombre, apellidos, telefono, empresaId }
//   Es la ruta con la que la web sabe quién ha entrado: sin email y rol no funciona ninguna página
//   privada. rol solo puede ser 'cliente' o 'empresa' (T-11).
//   PENDIENTE DE DECIDIR EN GRUPO: la #126 propone 'gestor_empresa' y 'admin'.
// PATCH /users/me      Cambia nombre, apellidos y telefono.
// GET   /companies/me  { id, nombreComercial, cif, telefono, direccion }
// PATCH /companies/me  Cambia nombreComercial, telefono y direccion.
//
// Los PATCH reciben solo los campos que han cambiado, y null borra uno opcional. Responden con
// todos los datos, porque la página se vuelve a rellenar con ellos. Nunca se envía contrasenaHash.
// Quién hace la petición está en req.usuario, después de autenticar (MAN-02, #135).
