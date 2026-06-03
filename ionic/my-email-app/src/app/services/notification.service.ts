import { Injectable } from '@angular/core';
import { Capacitor } from '@capacitor/core';
import { LocalNotifications, LocalNotificationSchema, LocalNotificationActionPerformed, PermissionStatus, ScheduleOptions } from '@capacitor/local-notifications';
import type { PluginListenerHandle } from '@capacitor/core';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  constructor() { }
  async requestPermission(): Promise<boolean> {
    const { display } = await LocalNotifications.requestPermissions();
    return display === 'granted';
  }

  /** Schedule a single notification */
  async scheduleNotification(
    id: number,
    title: string,
    body: string,
    at: Date
  ): Promise<void> {
    if (Capacitor.getPlatform() === 'web') {
      // fallback to browser Notification API
      if (Notification.permission !== 'granted') {
        await Notification.requestPermission();
      }
      new Notification(title, { body });
      return;
    }
    // check native permissions
    const perm = await LocalNotifications.checkPermissions();
    if (perm.display !== 'granted') {
      const granted = await this.requestPermission();
      if (!granted) {
        throw new Error('Notifications permission denied');
      }
    }

    const options: ScheduleOptions = {
      notifications: [{ id, title, body, schedule: { at }, smallIcon: 'ic_stat_icon', extra:   null } as LocalNotificationSchema]};
    await LocalNotifications.schedule(options);
  }
  async addListener(
    callback: (notification: LocalNotificationSchema) => void
  ): Promise<PluginListenerHandle> {
    // await the promise to get the actual handle
    const handle = await LocalNotifications.addListener(
      'localNotificationActionPerformed',
      (info: LocalNotificationActionPerformed) => {
        callback(info.notification);
      }
    );
    return handle;
  }
}
