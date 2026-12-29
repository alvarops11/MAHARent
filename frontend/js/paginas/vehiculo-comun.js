// Lo que comparten el marketplace y la ficha para enseñar un vehículo de la API.
// Los campos son los de la T-11 (#108); los opcionales, como la potencia, los de la T-12 (#109).

const COMBUSTIBLES = {
  gasolina: 'Gasolina',
  diesel: 'Diésel',
  hibrido: 'Híbrido',
  hibrido_enchufable: 'Híbrido enchufable',
  electrico: 'Eléctrico',
  gas: 'Gas',
};
const TRANSMISIONES = { manual: 'Manual', automatico: 'Automático' };
const DISPONIBILIDADES = { disponible: 'Disponible', ocupado: 'No disponible' };

const formatoEuros = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR',
  trailingZeroDisplay: 'stripIfInteger',
  useGrouping: 'always',
});
const formatoNumero = new Intl.NumberFormat('es-ES', { useGrouping: 'always' });

// Une un número con su unidad: 150 → «150 CV». Si la API no envía el número, null.
function conUnidad(numero, unidad) {
  return numero == null ? null : `${formatoNumero.format(numero)} ${unidad}`;
}

// Convierte el vehículo de la API en los textos que se ven en la página.
// Los datos opcionales que no llegan quedan en null y rellenar() quita su hueco.
export function textosVehiculo(vehiculo) {
  const combustible = COMBUSTIBLES[vehiculo.combustible] ?? null;
  const transmision = TRANSMISIONES[vehiculo.transmision] ?? null;

  return {
    nombre: [vehiculo.marca, vehiculo.modelo, vehiculo.version].filter(Boolean).join(' '),
    resumen: [vehiculo.anio, combustible, transmision].filter(Boolean).join(' · ') || null,
    descripcion: vehiculo.descripcion || null,
    precio: formatoEuros.format(vehiculo.precioMensual),
    duracion: conUnidad(vehiculo.duracionRenting, 'meses'),
    disponibilidad: DISPONIBILIDADES[vehiculo.disponibilidad] ?? null,
    combustible,
    transmision,
    potencia: conUnidad(vehiculo.potencia, 'CV'),
    plazas: conUnidad(vehiculo.numeroPlazas, 'plazas'),
    puertas: conUnidad(vehiculo.numeroPuertas, 'puertas'),
    kilometraje: conUnidad(vehiculo.kilometraje, 'km'),
  };
}

// Escribe cada texto en los elementos con data-dato="nombre-del-dato". Si no hay valor,
// quita el bloque data-opcional que lo contiene. Usa textContent para que lo que escriba
// una empresa nunca se interprete como HTML (T-16).
export function rellenar(contenedor, textos) {
  contenedor.querySelectorAll('[data-dato]').forEach((elemento) => {
    const texto = textos[elemento.dataset.dato];

    if (texto == null) {
      (elemento.closest('[data-opcional]') ?? elemento).remove();
    } else {
      elemento.textContent = texto;
    }
  });
}

// Fotos en el orden que marca la empresa, con la portada en primer lugar.
export function fotosOrdenadas(vehiculo) {
  return [...(vehiculo.imagenes ?? [])].sort(
    (a, b) => Boolean(b.portada) - Boolean(a.portada) || (a.orden ?? 0) - (b.orden ?? 0),
  );
}
