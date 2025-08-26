import { Component, signal } from '@angular/core';
import { Listar } from "./listar/listar";
import { Agregar } from "./agregar/agregar";

@Component({
  selector: 'app-root',
  imports: [Listar, Agregar],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('proyecto');
}
