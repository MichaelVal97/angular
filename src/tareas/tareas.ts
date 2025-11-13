import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TareasService, Tarea } from '../servicios/tareas.service';

@Component({
  selector: 'app-tareas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tareas.html'
})
export class TareasComponent {
  tareas: Tarea[];

  constructor(private tareasService: TareasService) {
    this.tareas = this.tareasService.obtenerTareas();
  }

  eliminar(id: number) {
    this.tareasService.eliminarTarea(id);
    this.tareas = this.tareasService.obtenerTareas();
  }
}
