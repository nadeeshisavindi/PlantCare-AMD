import TaskItem from "@/components/TaskItem"
import { EmptyState, ErrorBanner, Icon, Loading, Screen } from "@/components/ui"
import { useAuth } from "@/hooks/useAuth"
import { useData } from "@/hooks/useData"
import { completeTask } from "@/service/task.service"
import { CareTask } from "@/types"
import { daysFromToday } from "@/utils/date"
import { useRouter } from "expo-router"
import { useMemo } from "react"
import { Text, TouchableOpacity, View } from "react-native"

const Stat = ({ label, value, color }: { label: string; value: number; color: string }) => (
  <View className="mx-1 flex-1 items-center rounded-2xl bg-white py-3">
    <Text className="text-2xl font-bold" style={{ color }}>
      {value}
    </Text>
    <Text className="text-xs text-gray-500">{label}</Text>
  </View>
)

const HomeScreen = () => {
  const router = useRouter()
  const { user } = useAuth()
  const { plants, tasks, loading, error } = useData()

  const { pending, overdue, today, attention } = useMemo(() => {
    const pending = tasks.filter((t) => t.status === "pending")
    return {
      pending,
      overdue: pending.filter((t) => daysFromToday(t.dueDate) < 0).length,
      today: pending.filter((t) => daysFromToday(t.dueDate) === 0).length,
      attention: pending.filter((t) => daysFromToday(t.dueDate) <= 3).slice(0, 8)
    }
  }, [tasks])

  const toggle = (t: CareTask) => completeTask(t).catch(() => {})
  const first = user?.displayName?.split(" ")[0] ?? "there"

  return (
    <Screen title={`Hello, ${first} 🌱`} subtitle="Here is your garden today">
      {error ? <ErrorBanner message={error} /> : null}
      {loading ? (
        <Loading />
      ) : (
        <>
          <View className="mb-5 flex-row">
            <Stat label="Plants" value={plants.length} color="#059669" />
            <Stat label="Pending" value={pending.length} color="#0284c7" />
            <Stat label="Due today" value={today} color="#d97706" />
            <Stat label="Overdue" value={overdue} color="#ef4444" />
          </View>

          {overdue > 0 ? (
            <View className="mb-4 flex-row items-center rounded-xl bg-red-100 p-3">
              <Icon name="notifications-active" color="#ef4444" />
              <Text className="ml-2 flex-1 text-red-700">
                {overdue} care task{overdue > 1 ? "s are" : " is"} overdue. Your plants need you!
              </Text>
            </View>
          ) : null}

          <Text className="mb-2 text-lg font-bold text-emerald-900">Needs attention</Text>
          {attention.length === 0 ? (
            <EmptyState
              icon="spa"
              title={plants.length === 0 ? "No plants yet" : "All caught up"}
              message={
                plants.length === 0
                  ? "Add your first plant to start tracking its care."
                  : "No tasks due in the next 3 days."
              }
            />
          ) : (
            attention.map((t) => (
              <TaskItem
                key={t.id}
                task={t}
                onToggle={toggle}
                onPress={() => router.push({ pathname: "/tasks/form", params: { id: t.id } } as any)}
              />
            ))
          )}

          {plants.length === 0 ? (
            <TouchableOpacity
              onPress={() => router.push("/plants/form" as any)}
              className="mt-2 items-center rounded-xl bg-emerald-600 py-3.5"
            >
              <Text className="font-semibold text-white">Add your first plant</Text>
            </TouchableOpacity>
          ) : null}
        </>
      )}
    </Screen>
  )
}

export default HomeScreen
