// Único archivo que lee process.env: el resto del backend importa "entorno".

const puerto = Number(process.env.PORT);

if (!Number.isInteger(puerto) || puerto < 1 || puerto > 65535) {
  throw new Error('Falta la variable PORT o no es un puerto válido. Revisa el archivo .env.');
}

const uriMongo = process.env.MONGODB_URI;

if (!uriMongo) {
  throw new Error('Falta la variable MONGODB_URI. Revisa el archivo .env.');
}

// Un origen es protocolo, dominio y puerto, sin barra final: http://localhost:8000
const urlFrontend = process.env.FRONTEND_URL;

if (!URL.canParse(urlFrontend) || new URL(urlFrontend).origin !== urlFrontend) {
  throw new Error(
    'Falta la variable FRONTEND_URL o no es un origen válido, como http://localhost:8000. Revisa el archivo .env.',
  );
}

// HS256 necesita una clave de al menos 32 bytes (RFC 7518, apartado 3.2).
const claveJwt = process.env.JWT_SECRET;

if (!claveJwt || Buffer.byteLength(claveJwt) < 32) {
  throw new Error(
    'Falta la variable JWT_SECRET o tiene menos de 32 caracteres. Revisa el archivo .env.',
  );
}

export const entorno = {
  puerto,
  uriMongo,
  urlFrontend,
  claveJwt,
};
