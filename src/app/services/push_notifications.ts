import { Injectable } from '@angular/core';
import { PushNotifications, PushNotificationToken, PushNotificationActionPerformed, PushNotificationSchema } from '@capacitor/push-notifications';
import { Observable, fromEventPattern } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PushNotificationsService {
    register(): Promise<void> {
        return PushNotifications.register();
    }
    onRegistration(): Observable<PushNotificationToken> {
        return fromEventPattern<PushNotificationToken>(
            handler => PushNotifications.addListener('registration', handler),
            (_, listener) => listener.remove()
        );
    }
    onRegistrationError(): Observable<any> {
        return fromEventPattern<any>(
            handler => PushNotifications.addListener('registrationError', handler),
            (_, listener) => listener.remove()
        );
    }
    onPushNotificationReceived(): Observable<PushNotificationSchema> {
        return fromEventPattern<PushNotificationSchema>(
            handler => PushNotifications.addListener('pushNotificationReceived', handler),

            (_, listener) => listener.remove()
        );
    }
    onPushNotificationActionPerformed(): Observable<PushNotificationActionPerformed> {
        return fromEventPattern<PushNotificationActionPerformed>(
            handler => PushNotifications.addListener('pushNotificationActionPerformed', handler),   

            (_, listener) => listener.remove()
        );
    }           
}