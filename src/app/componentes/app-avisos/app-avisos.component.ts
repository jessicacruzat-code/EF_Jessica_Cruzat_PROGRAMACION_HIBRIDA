import { Component, OnInit } from '@angular/core';
import { Aviso } from 'src/app/modelo/avisos';
import { AvisoService } from 'src/app/servicios/aviso.service';
import { AvisoListComponent } from "../aviso-list/aviso-list.component";
import { AvisoFormComponent } from '../aviso-form/aviso-form.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-app-avisos',
  templateUrl: './app-avisos.component.html',
  styleUrls: ['./app-avisos.component.scss'],
  standalone: true,
  imports: [ AvisoListComponent, AvisoFormComponent, CommonModule, FormsModule],
})
export class AppAvisosComponent implements OnInit {

  listaAvisos: Aviso[] = [];

  constructor(private avisoService: AvisoService) {}

  ngOnInit() {
    this._actualiza();
  }

  private _actualiza() {
    this.listaAvisos = this.avisoService.getAvisos();
  }

  // Evento del formulario
  onCreateAvisos($event: { titulo: string; descripcion: string; imagen: string }) {

    const nuevo = new Aviso(
      Date.now(),               
      $event.titulo,
      $event.descripcion,
      new Date().toISOString(), 
      $event.imagen ?? ''      
    );

    this.avisoService.agregarAviso(nuevo);
    this._actualiza();
  }

  eliminarAviso(id: number) {
    this.avisoService.eliminarAviso(id);
    this._actualiza();
  }
}
