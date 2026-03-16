import { Injectable, inject } from '@angular/core';
import { ToastController, AlertController } from '@ionic/angular';

@Injectable({
  providedIn: 'root', // disponível globalmente
})
export class NotificationService {
  private toastController = inject(ToastController);
  private alertController = inject(AlertController);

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

  /**
   * Mostra um alerta de confirmação
   * @param header Título do alerta
   * @param message Mensagem do alerta
   * @returns Promise<boolean> true se confirmado, false se cancelado
   */
  async confirm(
    header: string,
    message: string,
    confirmText = 'Confirmar',
    cancelText = 'Cancelar',
  ): Promise<boolean> {
    return new Promise(async (resolve) => {
      const alert = await this.alertController.create({
        header,
        message,
        buttons: [
          {
            text: cancelText,
            role: 'cancel',
            handler: () => resolve(false),
          },
          {
            text: confirmText,
            role: 'confirm',
            handler: () => resolve(true),
          },
        ],
      });

      await alert.present();
    });
  }
}
