import * as Notifications from 'expo-notifications';

Notifications.setNotificationHandler({
  handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: true, shouldSetBadge: false }),
});

export async function scheduleTestReminder(seconds = 5) {
  const current = await Notifications.getPermissionsAsync();
  let status = current.status;
  if (status !== 'granted') status = (await Notifications.requestPermissionsAsync()).status;
  if (status !== 'granted') throw new Error('Allow notifications in your device settings to receive the test reminder.');
  return Notifications.scheduleNotificationAsync({
    content: { title: 'Foodie reminder 🍋', body: 'A good meal starts with a little inspiration. Open Foodie for a recipe.', data: { screen: 'home' } },
    trigger: { type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL, seconds },
  });
}

export async function cancelFoodieReminders() {
  return Notifications.cancelAllScheduledNotificationsAsync();
}

export async function scheduleDailyReminder(hour = 19, minute = 0) {
  const current = await Notifications.getPermissionsAsync();
  let status = current.status;
  if (status !== 'granted') status = (await Notifications.requestPermissionsAsync()).status;
  if (status !== 'granted') throw new Error('Allow notifications in your device settings to set a reminder.');
  return Notifications.scheduleNotificationAsync({
    content: { title: 'A little Foodie inspiration 🍅', body: 'Pick a recipe for tomorrow and make dinner easier.' },
    trigger: { type: Notifications.SchedulableTriggerInputTypes.DAILY, hour, minute },
  });
}
