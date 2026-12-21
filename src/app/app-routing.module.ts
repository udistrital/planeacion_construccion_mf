import { APP_BASE_HREF } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule, Routes, provideRouter } from '@angular/router';
import { getSingleSpaExtraProviders } from 'single-spa-angular';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { ConsultarPlanComponent } from './components/plan/consultar-plan/consultar-plan.component';
import { ListarPlanComponent } from './components/plan/listar-plan/listar-plan.component';
import { ConstruirPlanProyectoComponent } from './components/plan/construir-plan-proyecto/construir-plan-proyecto.component';
import { ConstruirPlanComponent } from './components/plan/construir-plan/construir-plan.component';
import { CrearPlanComponent } from './components/plan/crear-plan/crear-plan.component';
import { HabilitarReporteComponent } from './components/plan/habilitar-reporte/habilitar-reporte.component';
import { HabilitarReporteIniciativasComponent } from './components/plan/habilitar-reporte-iniciativas/habilitar-reporte-iniciativas.component';
import { GestionParametrosComponent } from './components/plan/gestion-parametros/gestion-parametros.component';
// import { PlanAccionComponent } from './components/plan/plan-accion/plan-accion.component';
import { GestionUsuariosComponent } from './components/plan/gestion-usuarios/gestion-usuarios.component';
import { PlanAccionFormulacionComponent } from './components/plan/plan-accion/plan-accion-formulacion/plan-accion-formulacion.component';
import { PlanAccionSeguimientoComponent } from './components/plan/plan-accion/plan-accion-seguimiento/plan-accion-seguimiento.component';

const routes: Routes = [
  {
    path: "consultar-plan/:plan_id/:nombrePlan/:tipo_plan_id",
    component: ConsultarPlanComponent
  },
  {
    path: "listar-plan",
    component: ListarPlanComponent
  },
  {
    path: "construir-plan-proyecto",
    component: ConstruirPlanProyectoComponent
  },
  {
    path: "construir-plan/:plan_id/:nombrePlan/:tipo_plan_id",
    component: ConstruirPlanComponent
  },
  {
    path: "crear-plan",
    component: CrearPlanComponent
  },
  {
    path: 'habilitar-reporte',
    component: HabilitarReporteComponent,
  },
  {
    path: 'habilitar-fechas-iniciativas',
    component: HabilitarReporteIniciativasComponent,
  },
  {
    path: 'gestion-parametros',
    component: GestionParametrosComponent
  },
  {
    path: 'consultar-plan-formulacion',
    component: PlanAccionFormulacionComponent,
  },
  {
    path: 'consultar-plan-seguimiento',
    component: PlanAccionSeguimientoComponent,
  },
  {
    path: 'gestion-usuarios',
    component: GestionUsuariosComponent,
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
  providers: [
    provideRouter(routes),
    { provide: APP_BASE_HREF, useValue: '/construccion/' },
    getSingleSpaExtraProviders(),
    provideHttpClient(withFetch())
  ]
})
export class AppRoutingModule { }
