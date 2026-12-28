import { app } from './app.js';
import { conectarBaseDatos } from './comun/config/baseDatos.js';
import { entorno } from './comun/config/entorno.js';

try {
  await conectarBaseDatos();
  console.log('Conexión con MongoDB establecida.');
} catch (error) {
  console.error(`No se ha podido conectar con MongoDB: ${error.message}`);
  process.exit(1);
}

app.listen(entorno.puerto, (error) => {
  if (error) {
    throw error;
  }
  console.log(`API de MAHARent escuchando en http://localhost:${entorno.puerto}`);
});
