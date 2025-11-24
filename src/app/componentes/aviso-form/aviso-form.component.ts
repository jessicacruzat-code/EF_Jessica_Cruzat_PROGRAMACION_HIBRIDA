import { Component, EventEmitter, Output } from '@angular/core';
import { NgForm } from '@angular/forms';
import { IonicModule, ToastController, AlertController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CameraService } from '../../servicios/camera.service';

@Component({
  selector: 'app-aviso-form',
  templateUrl: './aviso-form.component.html',
  styleUrls: ['./aviso-form.component.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class AvisoFormComponent {

  titulo = '';
  descripcion = '';
  imagen = '';

  @Output() onGuardar = new EventEmitter<{ titulo: string; descripcion: string; imagen: string }>();

  constructor(
    private toastCtrl: ToastController,
    private alertCtrl: AlertController,
    private camera: CameraService     // ✔ YA NO SALE EN ROJO
  ) {}

  async tomarFoto() {
    const foto = await this.camera.tomarFoto();
    if (foto) this.imagen = foto;
  }

  onClick(form: NgForm) {

    if (form.invalid || !this.imagen) {
      this.mostrarToast('Completa todos los campos correctamente', 'warning');
      return;
    }

    this.confirmarEnvio();
  }

  async confirmarEnvio() {
    const alert = await this.alertCtrl.create({
      header: 'Confirmar',
      message: '¿Deseas guardar este aviso?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { text: 'Guardar', handler: () => this.emitirAviso() }
      ]
    });

    await alert.present();
  }

  emitirAviso() {
    this.onGuardar.emit({
      titulo: this.titulo.trim(),
      descripcion: this.descripcion.trim(),
      imagen: this.imagen
    });

    this.titulo = '';
    this.descripcion = '';
    this.imagen = '';
  }

  async mostrarToast(msg: string, color = 'primary') {
    const toast = await this.toastCtrl.create({
      message: msg,
      duration: 2000,
      color
    });
    toast.present();
  }

}