import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CapitalizarPipe } from '../pipes/capitalizar.pipe';

@Component({
  selector: 'app-capitalizar',
  standalone: true,
  imports: [FormsModule, CapitalizarPipe],
  templateUrl: './capitalizar.html',
})
export class CapitalizarComponent {
  texto: string = '';
}
