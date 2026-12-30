import { Component, ElementRef, inject, output, signal, viewChild } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DatosVehiculo, Flota, Vehiculo } from './flota';

type Campo = keyof DatosVehiculo;

// Un mensaje por campo, como en los esquemas de la API (T-16, apartado 4.2).
const MENSAJES: Record<Campo, string> = {
  marca: 'La marca debe tener entre 2 y 40 caracteres.',
  modelo: 'Escribe el modelo, con 80 caracteres como máximo.',
  matricula: 'La matrícula debe tener entre 6 y 8 letras o números, como 4567LMN.',
  anio: 'El año debe estar entre 1980 y 2100.',
  precioMensual: 'La cuota debe ser un número mayor que 0.',
  duracionRenting: 'El plazo debe ser de 1 a 120 meses, sin decimales.',
  disponibilidad: 'Elige si el vehículo está disponible.',
  descripcion: 'Escribe una descripción, con 2000 caracteres como máximo.',
};

const ENTERO = Validators.pattern(/^\d+$/);

// Ventana para crear o editar un vehículo. La lista la abre con abrir() y, cuando la API lo ha
// guardado, recibe el resultado en (guardado).
@Component({
  selector: 'app-formulario-vehiculo',
  imports: [ReactiveFormsModule],
  templateUrl: './formulario-vehiculo.html',
})
export class FormularioVehiculo {
  private readonly flota = inject(Flota);
  private readonly ventana = viewChild.required<ElementRef<HTMLDialogElement>>('ventana');

  readonly guardado = output<Vehiculo>();

  // null si se está creando uno nuevo.
  protected readonly editando = signal<Vehiculo | null>(null);
  protected readonly guardando = signal(false);
  protected readonly errorGeneral = signal('');
  // Los errores no se enseñan hasta el primer intento de guardar, como en el resto de la web.
  private readonly intentado = signal(false);

  // Formulario reactivo: cada campo con su valor inicial y sus reglas. En el HTML,
  // formControlName une cada <input> con el campo que se llama igual.
  // Las reglas copian las de la T-12 y la T-16. La API las vuelve a comprobar siempre.
  protected readonly formulario = inject(NonNullableFormBuilder).group({
    marca: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(40)]],
    modelo: ['', [Validators.required, Validators.maxLength(80)]],
    matricula: ['', [Validators.required, Validators.pattern(/^[A-Z0-9]{6,8}$/)]],
    anio: [
      null as number | null,
      [Validators.required, ENTERO, Validators.min(1980), Validators.max(2100)],
    ],
    precioMensual: [null as number | null, [Validators.required, Validators.min(0.01)]],
    duracionRenting: [
      null as number | null,
      [Validators.required, ENTERO, Validators.min(1), Validators.max(120)],
    ],
    disponibilidad: ['disponible' as DatosVehiculo['disponibilidad'], Validators.required],
    descripcion: ['', [Validators.required, Validators.maxLength(2000)]],
  });

  abrir(vehiculo: Vehiculo | null = null): void {
    this.editando.set(vehiculo);
    this.intentado.set(false);
    this.errorGeneral.set('');
    // reset deja los valores iniciales; patchValue pone los del vehículo e ignora lo demás.
    this.formulario.reset();
    if (vehiculo) this.formulario.patchValue(vehiculo);
    this.ventana().nativeElement.showModal();
  }

  protected cerrar(): void {
    this.ventana().nativeElement.close();
  }

  // El mensaje de error de un campo, o '' si está bien.
  protected error(campo: Campo): string {
    const { errors } = this.formulario.controls[campo];
    if (!this.intentado() || !errors) return '';
    return errors['api'] ?? MENSAJES[campo];
  }

  protected async guardar(): Promise<void> {
    // Evita guardar dos veces. No se usa disabled en el botón porque perdería el foco.
    if (this.guardando()) return;

    this.intentado.set(true);
    this.errorGeneral.set('');
    this.limpiarTextos();

    if (this.formulario.invalid) {
      this.irAlPrimerError();
      return;
    }

    this.guardando.set(true);
    try {
      // Con el formulario válido, los campos numéricos ya no son null.
      const datos = this.formulario.getRawValue() as DatosVehiculo;
      const vehiculo = await this.flota.guardar(datos, this.editando()?.id);
      this.cerrar();
      this.guardado.emit(vehiculo);
    } catch (error) {
      this.mostrarErrorDeLaApi(error as ErrorDeLaApi);
    } finally {
      this.guardando.set(false);
    }
  }

  // Quita los espacios de los lados y deja la matrícula como la guarda la API: 4567 lmn → 4567LMN.
  private limpiarTextos(): void {
    const { marca, modelo, matricula, descripcion } = this.formulario.getRawValue();
    this.formulario.patchValue({
      marca: marca.trim(),
      modelo: modelo.trim(),
      matricula: matricula.replace(/[\s-]/g, '').toUpperCase(),
      descripcion: descripcion.trim(),
    });
  }

  // Cada error en su campo y el resumen al final. Lo escrito se conserva.
  private mostrarErrorDeLaApi({ message, details = [] }: ErrorDeLaApi): void {
    this.errorGeneral.set(message);
    for (const { field, message: mensaje } of details) {
      this.formulario.get(field)?.setErrors({ api: mensaje });
    }
    this.irAlPrimerError();
  }

  private irAlPrimerError(): void {
    const campo = Object.entries(this.formulario.controls).find(([, control]) => control.invalid);
    if (campo) document.getElementById(`vehiculo-${campo[0]}`)?.focus();
  }
}

// La parte de ErrorApi (frontend/js/api/cliente.js) que se usa aquí.
interface ErrorDeLaApi {
  message: string;
  details?: { field: string; message: string }[];
}
