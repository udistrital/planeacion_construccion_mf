import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import Swal from 'sweetalert2';
import { environment } from 'src/environments/environment';
import { DataRequest } from 'src/app/@core/interfaces/DataRequest.interface';
import { RequestManager } from 'src/app/components/services/requestManager';
import { Unidad } from '../habilitar-reporte/utils';

interface ProcesoFormulacion {
  Etiqueta: string;
  CodigoAbreviacion: string;
}

/** Fechas que rigen a una unidad según el mid (GET /iniciativa-proyecto-inversion/fechas-formulacion). */
interface FechaFormulacion {
  encontrado: boolean;
  fecha_inicio: string;
  fecha_fin: string;
}

const PROCESO_FORMULACION_INICIATIVAS: ProcesoFormulacion = { Etiqueta: 'Formulación', CodigoAbreviacion: 'FIPI_SP' };

/** Consulta las fechas de formulación de iniciativas que rigen a una unidad. */
@Component({
  selector: 'app-visualizar-fechas-iniciativas',
  templateUrl: './visualizar-fechas-iniciativas.component.html',
  styleUrls: ['./visualizar-fechas-iniciativas.component.scss']
})
export class VisualizarFechasIniciativasComponent implements OnInit {
  unidades: Unidad[] = [];
  auxUnidades: Unidad[] = [];
  procesos: ProcesoFormulacion[] = [PROCESO_FORMULACION_INICIATIVAS];
  vCargaCorrecta: boolean = false;

  fechas: FechaFormulacion[] = [];
  mostrarResultados: boolean = false;
  sinResultados: boolean = false;
  unidadConsultada: Unidad | null = null;
  procesoConsultado: ProcesoFormulacion | null = null;
  columnasTabla: string[] = ['Unidad', 'Proceso', 'Fecha_Inicial', 'Fecha_Final'];

  formFechas = new FormGroup({
    unidad: new FormControl<Unidad | null>(null, Validators.required),
    proceso: new FormControl<ProcesoFormulacion | null>(null, Validators.required),
  });

  constructor(private request: RequestManager) { }

  ngOnInit(): void {
    this.mostrarMensajeCarga();
    this.cargarUnidades();
  }

  cargarUnidades() {
    this.request.get(environment.PLANES_FORMULACION_MID, `formulacion/unidades`).subscribe({
      next: (data: DataRequest) => {
        if (data && data.Data && data.Data.length > 0) {
          this.unidades = data.Data;
          this.auxUnidades = [...this.unidades];
          this.vCargaCorrecta = true;
          Swal.close();
        } else {
          this.mostrarMensaje('warning', 'No se encontraron datos registrados');
        }
      },
      error: () => this.mostrarMensaje('warning', 'No se encontraron datos registrados')
    });
  }

  vBotonBuscar(): boolean {
    return this.vCargaCorrecta && this.formFechas.valid;
  }

  buscarFechas(): void {
    const { unidad, proceso } = this.formFechas.value;
    if (!this.vBotonBuscar() || !unidad || !proceso) {
      return;
    }
    this.alCambiarFiltro();
    this.mostrarMensajeCarga(true);
    this.request.get(environment.PLANES_MID, `iniciativa-proyecto-inversion/fechas-formulacion?dependencia_id=${encodeURIComponent(unidad.Id)}`)
      .subscribe({
        next: (data: DataRequest) => {
          Swal.close();
          this.unidadConsultada = unidad;
          this.procesoConsultado = proceso;
          if (data.Data && data.Data.encontrado) {
            this.fechas = [data.Data];
            this.mostrarResultados = true;
          } else {
            this.fechas = [];
            this.sinResultados = true;
          }
        },
        error: () => this.mostrarMensaje('error', 'No se pudieron consultar las fechas de formulación. Intente de nuevo por favor.')
      });
  }

  limpiarFormulario(): void {
    this.formFechas.reset();
    this.auxUnidades = [...this.unidades];
    this.fechas = [];
    this.alCambiarFiltro();
  }

  alCambiarFiltro(): void {
    this.mostrarResultados = false;
    this.sinResultados = false;
  }

  onKey(evento: Event): void {
    const value = (evento.target as HTMLInputElement).value.trim().toLowerCase();
    this.auxUnidades = this.unidades.filter(unidad => unidad.Nombre.toLowerCase().includes(value));
  }

  /** DD/MM/AAAA del día guardado (en UTC). */
  formatearFecha(fechaOriginal: string): string {
    const fechaObjeto = new Date(fechaOriginal);
    const dia = fechaObjeto.getUTCDate().toString().padStart(2, '0');
    const mes = (fechaObjeto.getUTCMonth() + 1).toString().padStart(2, '0');
    const anio = fechaObjeto.getUTCFullYear();
    return `${dia}/${mes}/${anio}`;
  }

  mostrarMensajeCarga(banderaPeticion: boolean = false): void {
    Swal.fire({
      title: (!banderaPeticion) ? 'Cargando datos...' : 'Procesando petición...',
      allowEscapeKey: false,
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      }
    });
  }

  private mostrarMensaje(icon: 'warning' | 'error', texto: string): void {
    Swal.fire({
      title: 'Error en la operación',
      text: texto,
      icon,
      showConfirmButton: false,
      timer: 2500
    });
  }
}
