import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AvisoService } from '../../servicios/aviso.service';
import { Aviso } from '../../modelo/avisos';

import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonButtons, IonBackButton
} from "@ionic/angular/standalone";

import { Router } from '@angular/router';
import { AvisoFormComponent } from '../../componentes/aviso-form/aviso-form.component';

@Component({
  selector: 'app-aviso-create',
  standalone: true,
  imports: [
    IonBackButton, IonButtons, IonContent, IonTitle,
    IonToolbar, IonHeader, CommonModule, AvisoFormComponent
  ],
  templateUrl: './aviso-create.page.html',
  styleUrls: ['./aviso-create.page.scss'],
})
export class AvisoCreatePage {

  constructor(
    private avisoService: AvisoService,
    private router: Router
  ) {}

  guardarAviso(data: any) {

    const nuevo = new Aviso(
      Date.now(),
      data.titulo,
      data.descripcion,
      new Date().toISOString(),
      data.imagen
    );

    this.avisoService.agregarAviso(nuevo);
    this.router.navigate(['/home']);
  }
}
