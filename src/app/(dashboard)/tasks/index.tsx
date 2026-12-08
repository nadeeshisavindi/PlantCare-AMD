import { useCallback, useMemo, useState } from "react"
import { FlatList, View } from "react-native"
import { useRouter } from "expo-router"
import { EmptyState, ErrorBanner, HeaderButton, Loading, Screen, Segmented } from "@/components/ui"
import TaskItem from "@/components/TaskItem"
import { useData } from "@/hooks/useData"
import { completeTask, reopenTask } from "@/service/task.service"
import { CareTask } from "@/types"

const TasksScreen = () => {
  const router = useRouter()
  const { tasks, loading, error } = useData()
  const [filter, setFilter] = useState<"pending" | "completed">("pending")

  const list = useMemo(() => {
    const l = tasks.filter((t) => t.status === filter)
    return filter === "completed" ? [...l].reverse() : l
  }, [tasks, filter])

  const toggle = useCallback(
    (t: CareTask) => (t.status === "completed" ? reopenTask(t.id) : completeTask(t)).catch(() => {}),
    []
  )
  const open = useCallback(
    (t: CareTask) => router.push({ pathname: "/tasks/form", params: { id: t.id } } as any),
    [router]
  )

  return (
    <Screen
      title="Care Tasks"
      scroll={false}
      right={<HeaderButton icon="add" onPress={() => router.push("/tasks/form" as any)} />}
    >
      {error ? <ErrorBanner message={error} /> : null}
      <View style={{ paddingHorizontal: 16 }}>
        <Segmented
          value={filter}
          onChange={setFilter}
          options={[
            { value: "pending", label: "Pending" },
            { value: "completed", label: "Completed" }
          ]}
        />
      </View>
      {loading ? (
        <Loading />
      ) : (
        <FlatList
          data={list}
          keyExtractor={(t) => t.id}
          renderItem={({ item }) => <TaskItem task={item} onToggle={toggle} onPress={open} />}
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 24 }}
          ListEmptyComponent={
            <EmptyState
              icon="checklist"
              title={filter === "pending" ? "Nothing to do" : "No completed tasks"}
              message={filter === "pending" ? "Tap + to schedule a care task." : undefined}
            />
          }
        />
      )}
    </Screen>
  )
}

export default TasksScreen
