import { Injectable } from '@angular/core';

export interface Tarea {
  id: number;
  titulo: string;
}

@Injectable({ providedIn: 'root' })
export class TareasService {
  private tareas: Tarea[] = [
    { id: 1, titulo: 'Aprender angular' },
    { id: 2, titulo: 'Practicar typeScript' },
    { id: 3, titulo: 'Hacer el proyecto de angular' }

  ];

  obtenerTareas() {
    return this.tareas;
  }

  eliminarTarea(id: number) {
    this.tareas = this.tareas.filter(t => t.id !== id);
  }
}
