import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';

const NOTIFICATION_STORAGE_KEY = 'istqbgo_notifications_enabled';
const NOTIFICATION_TIME_KEY = 'istqbgo_notification_time';
const DAILY_REMINDER_ID = 2001;

export const REMINDER_MESSAGES = [
  {
    title: '🔥 ¡Mantén viva tu racha en istqbGo!',
    body: 'Practica 5 minutos hoy y acércate a tu certificación ISTQB® CTFL v4.0.',
  },
  {
    title: '🦦 ¡La nutria QA te espera!',
    body: 'Repasa un capítulo de teoría o completa una lección rápida en el Roadmap.',
  },
  {
    title: '⚡ ¡Tus corazones están listos!',
    body: 'Gana XP, sube de liga y domina las técnicas de prueba ISTQB.',
  },
  {
    title: '🎯 Un paso más cerca del examen',
    body: 'Haz un test rápido de 15 preguntas en el Simulador de istqbGo.',
  },
];

export const notificationService = {
  isEnabled(): boolean {
    try {
      const saved = localStorage.getItem(NOTIFICATION_STORAGE_KEY);
      return saved === null ? false : saved === 'true';
    } catch {
      return false;
    }
  },

  getReminderTime(): string {
    try {
      return localStorage.getItem(NOTIFICATION_TIME_KEY) || '20:00';
    } catch {
      return '20:00';
    }
  },

  async requestPermission(): Promise<boolean> {
    if (Capacitor.isNativePlatform()) {
      try {
        const perm = await LocalNotifications.requestPermissions();
        return perm.display === 'granted';
      } catch (e) {
        console.warn('Error requesting native notification permission:', e);
        return false;
      }
    } else if (typeof window !== 'undefined' && 'Notification' in window) {
      try {
        const res = await Notification.requestPermission();
        return res === 'granted';
      } catch {
        return false;
      }
    }
    return false;
  },

  async scheduleDailyReminder(timeStr: string = '20:00'): Promise<boolean> {
    const hasPerm = await this.requestPermission();
    if (!hasPerm) return false;

    const [hourStr, minStr] = timeStr.split(':');
    const hour = parseInt(hourStr, 10) || 20;
    const minute = parseInt(minStr, 10) || 0;

    localStorage.setItem(NOTIFICATION_STORAGE_KEY, 'true');
    localStorage.setItem(NOTIFICATION_TIME_KEY, timeStr);

    if (Capacitor.isNativePlatform()) {
      try {
        await LocalNotifications.cancel({ notifications: [{ id: DAILY_REMINDER_ID }] }).catch(() => {});
        const msg = REMINDER_MESSAGES[Math.floor(Math.random() * REMINDER_MESSAGES.length)];

        const now = new Date();
        const trigger = new Date();
        trigger.setHours(hour, minute, 0, 0);
        if (trigger.getTime() <= now.getTime()) {
          trigger.setDate(trigger.getDate() + 1);
        }

        await LocalNotifications.schedule({
          notifications: [
            {
              id: DAILY_REMINDER_ID,
              title: msg.title,
              body: msg.body,
              schedule: {
                at: trigger,
                repeats: true,
                every: 'day',
              },
            },
          ],
        });
        return true;
      } catch (err) {
        console.warn('Failed to schedule native notification:', err);
        return false;
      }
    }
    return true;
  },

  async cancelDailyReminder(): Promise<void> {
    localStorage.setItem(NOTIFICATION_STORAGE_KEY, 'false');
    if (Capacitor.isNativePlatform()) {
      try {
        await LocalNotifications.cancel({ notifications: [{ id: DAILY_REMINDER_ID }] });
      } catch (e) {
        console.warn('Error canceling notifications:', e);
      }
    }
  },

  async sendTestNotification(): Promise<boolean> {
    const hasPerm = await this.requestPermission();
    if (!hasPerm) return false;

    const msg = REMINDER_MESSAGES[Math.floor(Math.random() * REMINDER_MESSAGES.length)];

    if (Capacitor.isNativePlatform()) {
      try {
        await LocalNotifications.schedule({
          notifications: [
            {
              id: Math.floor(Math.random() * 10000) + 2000,
              title: msg.title,
              body: msg.body,
              schedule: { at: new Date(Date.now() + 1000) },
            },
          ],
        });
        return true;
      } catch (err) {
        console.warn('Error sending test notification:', err);
        return false;
      }
    } else if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
      new Notification(msg.title, {
        body: msg.body,
        icon: './logo.png',
      });
      return true;
    }
    return false;
  },
};
