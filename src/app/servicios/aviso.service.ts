import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { Aviso } from '../modelo/avisos';

@Injectable({
  providedIn: 'root'
})
export class AvisoService {

  private STORAGE_KEY = 'avisos';
  private avisos: Aviso[] = [];

  constructor() {
    this.cargarDesdeStorage(); // carga inicial
  }

  async cargarDesdeStorage() {
    const { value } = await Preferences.get({ key: this.STORAGE_KEY });

    if (value) {
      this.avisos = JSON.parse(value);
    } else {
      this.avisos = []; // primera ejecución
    }
  }

  private async guardarEnStorage() {
    await Preferences.set({
      key: this.STORAGE_KEY,
      value: JSON.stringify(this.avisos)
    });
  }

  getAvisos(): Aviso[] {
    return this.avisos;
  }

  async agregarAviso(aviso: Aviso) {
    this.avisos.push(aviso);
    await this.guardarEnStorage();
  }

  async eliminarAviso(id: number) {
    this.avisos = this.avisos.filter(a => a.id !== id);
    await this.guardarEnStorage();
  }
}
