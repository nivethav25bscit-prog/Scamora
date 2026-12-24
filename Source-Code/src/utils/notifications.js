import AsyncStorage from '@react-native-async-storage/async-storage';

const REMINDER_STORAGE_KEY = '@scamora_daily_reminder';

const DAILY_TIPS = [
  'Never share OTPs, UPI PINs, or CVVs—even with callers claiming to be bank staff.',
  'Always verify shortened links by opening the official banking or shopping app directly.',
  'A UPI PIN is only needed to send money, never to receive a refund or payment.',
  'Legitimate employers never ask for registration fees or security deposits.',
];

function getNotificationsModule() {
  try {
    // Optional Expo Notifications integration when bundled
    return require('expo-notifications');
  } catch (_err) {
    return null;
  }
}

export async function getReminderSettings() {
  try {
    const raw = await AsyncStorage.getItem(REMINDER_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        enabled: Boolean(parsed.enabled),
        hour: parsed.hour ?? 9,
        minute: parsed.minute ?? 0,
      };
    }
  } catch (_err) {
    // Ignore storage read error
  }
  return { enabled: false, hour: 9, minute: 0 };
}

export async function enableDailyReminder({ hour = 9, minute = 0 } = {}) {
  const Notifications = getNotificationsModule();

  if (Notifications?.requestPermissionsAsync) {
    try {
      const existing = await Notifications.getPermissionsAsync();
      let finalStatus = existing?.status;

      if (finalStatus !== 'granted') {
        const requested = await Notifications.requestPermissionsAsync();
        finalStatus = requested?.status;
      }

      if (finalStatus !== 'granted') {
        return {
          success: false,
          permissionDenied: true,
          error:
            'Notification permission was denied. Enable notifications in device settings to receive daily tips.',
        };
      }

      if (Notifications.cancelAllScheduledNotificationsAsync) {
        await Notifications.cancelAllScheduledNotificationsAsync();
      }

      if (Notifications.scheduleNotificationAsync) {
        const tip = DAILY_TIPS[Math.floor(Math.random() * DAILY_TIPS.length)];
        await Notifications.scheduleNotificationAsync({
          content: {
            title: 'Scamora Daily Safety Tip',
            body: tip,
          },
          trigger: {
            hour,
            minute,
            repeats: true,
          },
        });
      }
    } catch (_err) {
      return {
        success: false,
        error: 'Could not schedule notification on this device.',
      };
    }
  }

  const nextSettings = { enabled: true, hour, minute };
  try {
    await AsyncStorage.setItem(
      REMINDER_STORAGE_KEY,
      JSON.stringify(nextSettings)
    );
  } catch (_err) {
    // Keep going
  }

  return {
    success: true,
    settings: nextSettings,
    isLocalFallback: !Notifications,
  };
}

export async function disableDailyReminder() {
  const Notifications = getNotificationsModule();
  if (Notifications?.cancelAllScheduledNotificationsAsync) {
    try {
      await Notifications.cancelAllScheduledNotificationsAsync();
    } catch (_err) {
      // Non-blocking
    }
  }

  const nextSettings = { enabled: false, hour: 9, minute: 0 };
  try {
    await AsyncStorage.setItem(
      REMINDER_STORAGE_KEY,
      JSON.stringify(nextSettings)
    );
  } catch (_err) {
    // Non-blocking
  }
  return { success: true, settings: nextSettings };
}
