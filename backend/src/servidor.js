import { app } from './app.js';
import { entorno } from './comun/config/entorno.js';

app.listen(entorno.puerto, (error) => {
  if (error) {
    throw error;
  }
  console.log(`API de MAHARent escuchando en http://localhost:${entorno.puerto}`);
});
