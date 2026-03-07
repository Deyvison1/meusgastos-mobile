import { Injectable, inject } from '@angular/core';
import { ToastController } from '@ionic/angular';

@Injectable({
  providedIn: 'root', // disponível globalmente
})
export class NotificationService {
  private toastController = inject(ToastController);

  /**
   * Exibe uma mensagem toast
   * @param message Texto da mensagem
   * @param color Cores possíveis: success, danger, warning, primary, etc
   * @param duration Duração em ms (padrão 2s)
   */
  async show(
    message: string,
    color: 'success' | 'danger' | 'warning' | 'primary' = 'success',
    duration = 2000,
  ) {
    const toast = await this.toastController.create({
      message,
      color,
      duration,
      position: 'bottom',
    });
    await toast.present();
  }
}
