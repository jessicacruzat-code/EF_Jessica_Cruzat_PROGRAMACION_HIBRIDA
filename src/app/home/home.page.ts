import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Aviso } from '../modelo/avisos';
import { AvisoService } from '../servicios/aviso.service';
import { AvisoListComponent } from "../componentes/aviso-list/aviso-list.component";
import { addIcons } from 'ionicons';
import { addOutline } from 'ionicons/icons';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonFab, IonFabButton, IonIcon } from "@ionic/angular/standalone";
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [IonIcon, IonFabButton, IonFab, IonContent, IonTitle, IonToolbar, IonHeader, CommonModule, AvisoListComponent, RouterModule]
})
export class HomePage {

  avisos: Aviso[] = [];

  constructor(private avisoService: AvisoService) {
    addIcons({ addOutline });
  }

  async ionViewWillEnter() {
    await this.avisoService.cargarDesdeStorage();
    this.avisos = this.avisoService.getAvisos();
  }


  eliminarAviso(id: number) {
    this.avisoService.eliminarAviso(id);
    this.ionViewWillEnter();
  }
}

