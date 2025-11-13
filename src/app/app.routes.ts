import { Routes } from '@angular/router';
import { SaludoComponent } from '../saludo/saludo';
import { TareasComponent } from '../tareas/tareas';
import { AcercaComponent } from '../acerca/acerca';
import { CapitalizarComponent } from '../pipes/capitalizar';

export const routes: Routes = [
  { path: 'inicio', component: SaludoComponent },
  { path: 'tareas', component: TareasComponent },
  { path: 'acerca', component: AcercaComponent },
   { path: 'capitalizar', component: CapitalizarComponent },
  { path: '', redirectTo: '/inicio', pathMatch: 'full' }
];
