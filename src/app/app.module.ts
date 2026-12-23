import { MatCheckboxModule } from '@angular/material/checkbox';
import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatPaginatorIntl, MatPaginatorModule } from '@angular/material/paginator';
import { MatFormFieldModule} from '@angular/material/form-field';
import { MatDialogModule } from '@angular/material/dialog';
import { MatRadioModule } from '@angular/material/radio';
import { MatMenuModule } from '@angular/material/menu';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule, MatDateFormats, DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { PlanComponent } from './components/plan/plan.component';
import { CrearPlanComponent } from './components/plan/crear-plan/crear-plan.component';
import { ConstruirPlanProyectoComponent } from './components/plan/construir-plan-proyecto/construir-plan-proyecto.component';
import { ConsultarPlanComponent } from './components/plan/consultar-plan/consultar-plan.component';
import { HabilitarReporteComponent } from './components/plan/habilitar-reporte/habilitar-reporte.component';
import { ListarPlanComponent } from './components/plan/listar-plan/listar-plan.component';
import { ArbolComponent } from './components/arbol/arbol.component';
import { ConstruirPlanComponent } from './components/plan/construir-plan/construir-plan.component';
import { EditarDialogComponent } from './components/plan/construir-plan/editar-dialog/editar-dialog.component';
import { AgregarDialogComponent } from './components/plan/construir-plan/agregar-dialog/agregar-dialog.component';
import { FuncionamientoComponent } from './components/plan/habilitar-reporte/funcionamiento/funcionamiento.component';
import { InversionComponent } from './components/plan/habilitar-reporte/inversion/inversion.component';
import { TablaUnidadesComponent } from './components/plan/habilitar-reporte/tabla-unidades/tabla-unidades.component';
import { HabilitarReporteIniciativasComponent } from './components/plan/habilitar-reporte-iniciativas/habilitar-reporte-iniciativas.component';
import { VisualizarFechasIniciativasComponent } from './components/plan/visualizar-fechas-iniciativas/visualizar-fechas-iniciativas.component';
import { GestionParametrosComponent } from './components/plan/gestion-parametros/gestion-parametros.component';
import { FormParametrosComponent } from './components/plan/gestion-parametros/form-parametros/form-parametros.component';
// import { PlanAccionComponent } from './components/plan/plan-accion/plan-accion.component';
import { GestionUsuariosComponent } from './components/plan/gestion-usuarios/gestion-usuarios.component';
import { FormUsuariosComponent } from './components/plan/gestion-usuarios/form-usuarios/form-usuarios.component';
import { PlanAccionFormulacionComponent } from './components/plan/plan-accion/plan-accion-formulacion/plan-accion-formulacion.component';
import { PlanAccionSeguimientoComponent } from './components/plan/plan-accion/plan-accion-seguimiento/plan-accion-seguimiento.component';
import { TrimestreDialogComponent } from './components/plan/plan-accion/trimestre-dialog/trimestre-dialog.component';
import { PlanAccionComponent } from './components/plan/plan-accion/plan-accion.component';
import { DateFnsAdapter } from '@angular/material-date-fns-adapter';
import { es } from 'date-fns/locale'
import { TranslationPaginator } from './components/services/translationPaginator';

export const DATE_FORMATS: MatDateFormats = {
  parse: {dateInput: 'dd/MM/yyyy'},
  display: {
    dateInput: 'dd/MM/yyyy',
    monthYearLabel: 'MMM yyyy',
    dateA11yLabel: 'LL',
    monthYearA11yLabel: 'yyyy'
  }
}

@NgModule({
  declarations: [
    AppComponent,
    PlanComponent,
    CrearPlanComponent,
    ConstruirPlanProyectoComponent,
    ConsultarPlanComponent,
    HabilitarReporteComponent,
    ListarPlanComponent,
    ArbolComponent,
    ConstruirPlanComponent,
    EditarDialogComponent,
    AgregarDialogComponent,
    FuncionamientoComponent,
    InversionComponent,
    TablaUnidadesComponent,
    HabilitarReporteIniciativasComponent,
    VisualizarFechasIniciativasComponent,
    GestionParametrosComponent,
    FormParametrosComponent,
    PlanAccionComponent,
    GestionUsuariosComponent,
    FormUsuariosComponent,
    PlanAccionFormulacionComponent,
    PlanAccionSeguimientoComponent,
    TrimestreDialogComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    MatIconModule,
    MatTableModule,
    MatInputModule,
    ReactiveFormsModule,
    MatCardModule,
    MatSelectModule,
    MatPaginatorModule,
    MatFormFieldModule,
    MatDialogModule,
    MatRadioModule,
    BrowserAnimationsModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatCheckboxModule,
    MatButtonModule,
    MatMenuModule
  ],
  providers: [
    { provide: MatPaginatorIntl, useClass: TranslationPaginator },
    { provide: DateAdapter, useClass: DateFnsAdapter },
    { provide: MAT_DATE_FORMATS, useValue: DATE_FORMATS },
    { provide: MAT_DATE_LOCALE, useValue: es }
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  bootstrap: [AppComponent]
})
export class AppModule { }
