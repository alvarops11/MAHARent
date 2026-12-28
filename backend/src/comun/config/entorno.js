// Único archivo que lee process.env: el resto del backend importa "entorno".

const puerto = Number(process.env.PORT);

if (!Number.isInteger(puerto) || puerto < 1 || puerto > 65535) {
  throw new Error('Falta la variable PORT o no es un puerto válido. Revisa el archivo .env.');
}

const uriMongo = process.env.MONGODB_URI;

if (!uriMongo) {
  throw new Error('Falta la variable MONGODB_URI. Revisa el archivo .env.');
}

export const entorno = {
  puerto,
  uriMongo,
};
