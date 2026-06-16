import { Component, HostBinding } from '@angular/core';

@Component({
  selector: 'app-listado',
  imports: [],
  templateUrl: './listado.html',
  styleUrl: './listado.css'
})
export class ListadoComponent {
  nombre = 'Yurem';
  descripcion = 'Listado de elementos usando Angular y Bootstrap';

  elementos: string[] = ['Angular', 'Bootstrap', 'TypeScript'];

  @HostBinding('class')
  clases = 'd-block p-3 border rounded shadow-sm';

  agregarElemento(nuevoElemento: string) {
    if (nuevoElemento !== '') {
      this.elementos.push(nuevoElemento);
    }
  }
}