import { Router } from 'express';

export const rutasAutenticacion = Router();

// AQUÍ VA LA ALV-01 (#128): registro, inicio y cierre de sesión (T-09, apartado 8.1).
//
// La web ya llama a estas rutas desde frontend/js/api/autenticacion.js (MAN-04) y las usan el
// registro, el login y la cabecera (MAN-06, #139).
//
// POST /auth/register/client   { nombre, apellidos, email, password, telefono? }
// POST /auth/register/company  { nombreComercial, cif, email, password, telefono? }
//   Responden 201. El rol lo pone la ruta, y la empresa queda activa al registrarse.
//   Si el correo o el CIF ya existen, 409. La contraseña va de 8 caracteres a 72 bytes (bcrypt).
// POST /auth/login             { email, password }
//   Guarda firmarTokenAcceso({ usuarioId, rol, empresaId }) en la cookie COOKIE_ACCESO, con
//   HttpOnly, Secure y SameSite=Lax. Si el correo o la contraseña fallan, 401 con el mismo mensaje.
// POST /auth/logout            Borra las cookies y responde 204, aunque el acceso haya caducado.
// POST /auth/refresh           No está en la T-09, pero la web la necesita (T-14, apartado 5.2):
//   cliente.js la llama sola cuando otra ruta responde 401. Cambia las dos cookies o responde 401.
//
// Ya hechos en comun/ (MAN-02, #135): limitarLogin, solo para el login, y validar.
// La T-14 decide que se guarda el hash del token de renovación en la base de datos.
// PENDIENTE DE DECIDIR EN GRUPO: en qué campo. Ni la T-11 ni la ADR-01 (#125) tienen uno para él.
// Los usuarios suspendidos quedan fuera del MVP (T-10, #106): usuarios no tiene ese estado.
