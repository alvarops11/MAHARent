import { textosVehiculo } from '@web/paginas/vehiculo-comun.js';
import { nombreCliente, textoDia, textoDuracion } from '../comun/textos-renting';
import { CondicionesContrato, Contrato } from './contratos';

// Cómo se ve cada estado; clase es un modificador de .status en el SCSS.
const ESTADOS = {
  activo: { texto: 'Activo', clase: 'status--renting' },
  finalizado: { texto: 'Finalizado', clase: 'status--draft' },
  cancelado: { texto: 'Cancelado', clase: 'status--draft' },
};

// Lo que se ve de cada contrato para las dos partes. La zona del cliente lo usa tal cual.
export function textosContrato(contrato: CondicionesContrato) {
  const { vehiculo, estado, precioMensual, fechaInicio, fechaCierre } = contrato;
  const { nombre, precio } = textosVehiculo({ ...vehiculo, precioMensual });
  // Un contrato puede estar activo y no haber empezado todavía.
  const sinEmpezar = estado === 'activo' && new Date(fechaInicio) > new Date();
  // Los días los cuenta la API.
  const dias = contrato.diasTranscurridos === 1 ? '1 día' : `${contrato.diasTranscurridos} días`;
  return {
    id: contrato.id,
    vehiculo: `${nombre} (${vehiculo.matricula})`,
    precio: `${precio}/mes`,
    duracion: textoDuracion(contrato.duracionMeses),
    seguimiento: sinEmpezar ? `Empieza el ${textoDia(fechaInicio)}` : `${dias} de renting`,
    inicio: sinEmpezar ? undefined : `Inicio: ${textoDia(fechaInicio)}`,
    fin: fechaCierre
      ? `Fin: ${textoDia(fechaCierre)}`
      : `Fin previsto: ${textoDia(contrato.fechaFinPrevista)}`,
    estado: ESTADOS[estado],
  };
}

// Lo que ve la empresa, en «Contratos» y en «Cancelaciones»: lo anterior y quién es el cliente.
export function crearFichaContrato(contrato: Contrato) {
  const { cliente, estado } = contrato;
  return {
    ...textosContrato(contrato),
    cliente: nombreCliente(cliente),
    // Como en las solicitudes: el correo solo hace falta mientras el renting sigue en marcha.
    email: estado === 'activo' ? cliente.email : undefined,
  };
}
