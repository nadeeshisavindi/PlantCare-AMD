import { CareTask } from "@/types"
import * as Notifications from "expo-notifications"
import { Platform } from "react-native"

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false
  })
})

const ensurePermission = async () => {
  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("care-reminders", {
      name: "Care reminders",
      importance: Notifications.AndroidImportance.DEFAULT
    })
  }
  const current = await Notifications.getPermissionsAsync()
  if (current.granted) return true
  if (!current.canAskAgain) return false
  const asked = await Notifications.requestPermissionsAsync()
  return asked.granted
}

export const cancelReminders = () => Notifications.cancelAllScheduledNotificationsAsync()


export const syncReminders = async (tasks: CareTask[]) => {
  if (!(await ensurePermission())) return
  await Notifications.cancelAllScheduledNotificationsAsync()
  const now = new Date()
  const upcoming = tasks.filter((t) => t.status === "pending")
  let count = 0
  for (const t of upcoming) {
    if (count >= 60) break 
    const [y, m, d] = t.dueDate.split("-").map(Number)
    const when = new Date(y, m - 1, d, 8, 0, 0)
    if (when <= now) continue
    await Notifications.scheduleNotificationAsync({
      content: {
        title: `🌱 ${t.plantName}`,
        body: `${t.title} is due today`
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: when,
        channelId: "care-reminders"
      }
    })
    count++
  }
}
