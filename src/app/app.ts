import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ListadoComponent } from "./listado/listado";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ListadoComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('actividad-angular-bootstrap');
}
