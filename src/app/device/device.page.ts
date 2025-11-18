import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { PushNotifications } from '@capacitor/push-notifications';

@Component({
  selector: 'app-device',
  templateUrl: './device.page.html',
  styleUrls: ['./device.page.scss'],
  standalone: true,
  imports: [
    IonicModule,
    CommonModule
  ]
})
export class DevicePage {
  mensaje = '';

  async activarNotificaciones() {
    const perm = await PushNotifications.requestPermissions();
    if (perm.receive !== 'granted') {
      this.mensaje = 'Permiso denegado';
      return;
    }

    await PushNotifications.register();

    PushNotifications.addListener('registration', (token) => {
      this.mensaje = 'Token: ' + token.value;
    });

    PushNotifications.addListener('registrationError', () => {
      this.mensaje = 'Error al registrar';
    });

    PushNotifications.addListener('pushNotificationReceived', (n) => {
      this.mensaje = 'Notificación: ' + n.title;
    });
  }
}