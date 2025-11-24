import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Aviso } from 'src/app/modelo/avisos';
import { CommonModule } from '@angular/common';
import { addIcons } from 'ionicons';
import { trashOutline } from 'ionicons/icons';
import { IonList, IonItem, IonLabel, IonButton, IonIcon, IonAvatar, AlertController } from "@ionic/angular/standalone";

@Component({
  selector: 'app-aviso-list',
  templateUrl: './aviso-list.component.html',
  styleUrls: ['./aviso-list.component.scss'],
  standalone: true,
  imports: [IonAvatar, IonIcon, IonButton, IonLabel, IonItem, IonList, CommonModule],
})
export class AvisoListComponent {

  @Input() avisos: Aviso[] = [];
  @Output() onEliminar = new EventEmitter<number>();

  constructor(private alertCtrl: AlertController) {
    addIcons({ trashOutline });
  }

  async confirmarEliminar(id: number) {
    const alert = await this.alertCtrl.create({
      header: 'Confirmar eliminación',
      message: '¿Seguro que deseas eliminar este aviso?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { text: 'Eliminar', role: 'destructive', handler: () => this.onEliminar.emit(id) }
      ]
    });

    await alert.present();
  }
}