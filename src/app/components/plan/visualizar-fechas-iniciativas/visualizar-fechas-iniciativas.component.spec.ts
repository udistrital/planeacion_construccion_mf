import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { RequestManager } from 'src/app/components/services/requestManager';
import { VisualizarFechasIniciativasComponent } from './visualizar-fechas-iniciativas.component';

describe('VisualizarFechasIniciativasComponent', () => {
  const unidades = { Data: [{ Id: '41', Nombre: 'OATI' }, { Id: '42', Nombre: 'Facultad de Ingeniería' }] };
  let component: VisualizarFechasIniciativasComponent;
  let request: jasmine.SpyObj<RequestManager>;

  /** Responde las unidades y, en la consulta de fechas, la respuesta indicada. */
  function responderFechas(respuesta: object): void {
    request.get.and.callFake((_path: any, endpoint: string) => of(endpoint.startsWith('iniciativa-proyecto-inversion/') ? respuesta : unidades));
  }

  beforeEach(() => {
    request = jasmine.createSpyObj('RequestManager', ['get']);
    responderFechas({});
    TestBed.configureTestingModule({
      declarations: [VisualizarFechasIniciativasComponent],
      providers: [{ provide: RequestManager, useValue: request }],
      schemas: [NO_ERRORS_SCHEMA]
    }).overrideTemplate(VisualizarFechasIniciativasComponent, '');
    component = TestBed.createComponent(VisualizarFechasIniciativasComponent).componentInstance;
    component.ngOnInit();
  });

  it('filtra las unidades por nombre', () => {
    component.onKey({ target: { value: ' ingen' } } as any);
    expect(component.auxUnidades.map(unidad => unidad.Id)).toEqual(['42']);
  });

  it('consulta las fechas de la unidad y las muestra como días', () => {
    responderFechas({ Data: { encontrado: true, fecha_inicio: '2026-12-01T00:00:00Z', fecha_fin: '2026-12-15T00:00:00Z' } });
    component.formFechas.setValue({ unidad: component.unidades[0], proceso: component.procesos[0] });

    component.buscarFechas();

    expect(request.get.calls.mostRecent().args[1]).toBe('iniciativa-proyecto-inversion/fechas-formulacion?dependencia_id=41');
    expect(component.mostrarResultados).toBeTrue();
    expect(component.formatearFecha(component.fechas[0].fecha_inicio)).toBe('01/12/2026');
  });

  it('avisa cuando la unidad no tiene fechas', () => {
    responderFechas({ Data: { encontrado: false } });
    component.formFechas.setValue({ unidad: component.unidades[0], proceso: component.procesos[0] });

    component.buscarFechas();

    expect(component.sinResultados).toBeTrue();
  });
});
