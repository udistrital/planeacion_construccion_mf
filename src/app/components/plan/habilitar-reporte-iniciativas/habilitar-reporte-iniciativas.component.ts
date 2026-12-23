import { Component } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { format } from 'date-fns';
import Swal from 'sweetalert2';
import { environment } from 'src/environments/environment';
import { RequestManager } from 'src/app/components/services/requestManager';
import { Unidad } from '../habilitar-reporte/utils';

/** Cuerpo de PUT /iniciativa-proyecto-inversion/fechas-formulacion en el mid. */
interface SolicitudFechasFormulacion {
  fecha_inicio: string;
  fecha_fin: string;
  unidades: Pick<Unidad, 'Id' | 'Nombre'>[];
}

/**
 * Planeación habilita las fechas de formulación de iniciativas a unas unidades. El mid deja cada
 * unidad solo en el rango que se guarda; quién las habilita lo saca del token de la sesión, y solo
 * la OAP puede hacerlo.
 */
@Component({
  selector: 'app-habilitar-reporte-iniciativas',
  templateUrl: './habilitar-reporte-iniciativas.component.html',
  styleUrls: ['./habilitar-reporte-iniciativas.component.scss']
})
export class HabilitarReporteIniciativasComponent {
  tipoSelected: boolean = false;
  banderaUnidadesInteres: boolean = false;
  tipo: string | undefined;
  unidadesInteres: Unidad[] = [];

  selectTipo = new FormControl('');
  formFechas = new FormGroup({
    fechaInicio: new FormControl<Date | null>(null),
    fechaFin: new FormControl<Date | null>(null)
  });

  constructor(private request: RequestManager) { }

  manejarCambiosUnidadesInteres(nuevasUnidades: Unidad[]) {
    this.unidadesInteres = nuevasUnidades || [];
  }

  onChangeProceso(tipo: string) {
    this.tipoSelected = !!tipo;
    this.tipo = tipo;
  }

  guardar() {
    if (this.unidadesInteres.length == 0) {
      this.mostrarMensaje('warning', 'Por favor seleccione las unidades de interés para continuar');
      return;
    }

    const { fechaInicio, fechaFin } = this.formFechas.value;
    if (!fechaInicio || !fechaFin) {
      this.mostrarMensaje('error', 'Por favor complete las fechas para continuar');
      return;
    }

    Swal.fire({
      title: 'Habilitar Fechas',
      text: '¿Desea habilitar la formulación de iniciativas para proyectos de inversión para las unidades seleccionadas?',
      showCancelButton: true,
      confirmButtonText: 'Sí',
      cancelButtonText: 'No',
      allowOutsideClick: false,
    }).then((result) => {
      if (result.isConfirmed) {
        this.habilitar(fechaInicio, fechaFin);
      }
    });
  }

  limpiarForm() {
    this.tipo = undefined;
    this.tipoSelected = false;
    this.selectTipo.setValue('');
    this.unidadesInteres = [];
    this.banderaUnidadesInteres = false;
    this.formFechas.reset();
  }

  private habilitar(fechaInicio: Date, fechaFin: Date) {
    Swal.fire({
      title: 'Procesando petición...',
      allowEscapeKey: false,
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      }
    });

    const solicitud: SolicitudFechasFormulacion = {
      // Se envía el día sin hora, para que no dependa de la zona horaria del navegador.
      fecha_inicio: format(fechaInicio, 'yyyy-MM-dd'),
      fecha_fin: format(fechaFin, 'yyyy-MM-dd'),
      unidades: this.unidadesInteres.map(({ Id, Nombre }) => ({ Id, Nombre })),
    };

    this.request.put(environment.PLANES_MID, 'iniciativa-proyecto-inversion', solicitud, 'fechas-formulacion')
      .subscribe({
        next: () => {
          Swal.fire({
            title: 'Fechas Actualizadas',
            icon: 'success',
            showConfirmButton: false,
            timer: 2500
          });
          this.limpiarForm();
        },
        error: (error) => this.mostrarMensaje('error',
          error?.error?.Message || 'Hubo un problema al procesar la solicitud. Por favor, inténtelo de nuevo.')
      });
  }

  private mostrarMensaje(icon: 'warning' | 'error', texto: string) {
    Swal.fire({
      title: 'Error en la operación',
      text: texto,
      icon,
      showConfirmButton: false,
      timer: 2500
    });
  }
}
