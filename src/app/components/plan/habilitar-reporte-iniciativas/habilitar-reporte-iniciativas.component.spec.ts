import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import Swal from 'sweetalert2';
import { RequestManager } from 'src/app/components/services/requestManager';
import { HabilitarReporteIniciativasComponent } from './habilitar-reporte-iniciativas.component';

describe('HabilitarReporteIniciativasComponent', () => {
  let component: HabilitarReporteIniciativasComponent;
  let request: jasmine.SpyObj<RequestManager>;

  beforeEach(() => {
    request = jasmine.createSpyObj('RequestManager', ['put']);
    request.put.and.returnValue(of({ Success: true, Data: [] }));
    TestBed.configureTestingModule({
      declarations: [HabilitarReporteIniciativasComponent],
      providers: [{ provide: RequestManager, useValue: request }],
      schemas: [NO_ERRORS_SCHEMA]
    }).overrideTemplate(HabilitarReporteIniciativasComponent, '');
    component = TestBed.createComponent(HabilitarReporteIniciativasComponent).componentInstance;
  });

  it('envía al mid las fechas como días y las unidades, sin el usuario', async () => {
    spyOn(Swal, 'fire').and.resolveTo({ isConfirmed: true } as any);
    component.unidadesInteres = [{ Id: '41', Nombre: 'OATI', FechaModificacion: '2026-01-01' } as any];
    component.formFechas.setValue({ fechaInicio: new Date(2026, 11, 1), fechaFin: new Date(2026, 11, 15) });

    component.guardar();
    await Promise.resolve();

    const [, ruta, cuerpo, id] = request.put.calls.mostRecent().args;
    expect(`${ruta}/${id}`).toBe('iniciativa-proyecto-inversion/fechas-formulacion');
    expect(cuerpo).toEqual({
      fecha_inicio: '2026-12-01',
      fecha_fin: '2026-12-15',
      unidades: [{ Id: '41', Nombre: 'OATI' }],
    });
  });

  it('muestra el mensaje del mid cuando no habilita las fechas', async () => {
    const fire = spyOn(Swal, 'fire').and.resolveTo({ isConfirmed: true } as any);
    request.put.and.returnValue(throwError(() => ({ error: { Message: 'La fecha de inicio no puede ser posterior a la de fin.' } })));
    component.unidadesInteres = [{ Id: '41', Nombre: 'OATI' }];
    component.formFechas.setValue({ fechaInicio: new Date(2026, 11, 15), fechaFin: new Date(2026, 11, 1) });

    component.guardar();
    await Promise.resolve();

    expect(fire.calls.mostRecent().args[0]).toEqual(jasmine.objectContaining({
      text: 'La fecha de inicio no puede ser posterior a la de fin.'
    }));
  });

  it('sin unidades o sin fechas no guarda', () => {
    spyOn(Swal, 'fire').and.resolveTo({ isConfirmed: true } as any);
    component.guardar();
    component.unidadesInteres = [{ Id: '41', Nombre: 'OATI' }];
    component.guardar();
    expect(request.put).not.toHaveBeenCalled();
  });
});
