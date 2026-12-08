import { Alert, Image, Text, View } from "react-native"
import { useLocalSearchParams, useRouter } from "expo-router"
import { Button, EmptyState, Icon, Screen } from "@/components/ui"
import TaskItem from "@/components/TaskItem"
import { useAuth } from "@/hooks/useAuth"
import { useData } from "@/hooks/useData"
import { useLoader } from "@/hooks/useLoader"
import { deletePlant } from "@/service/plant.service"
import { completeTask, reopenTask } from "@/service/task.service"
import { CareTask } from "@/types"

const PlantDetailScreen = () => {
  const router = useRouter()
  const { id } = useLocalSearchParams<{ id: string }>()
  const { user } = useAuth()
  const { plants, tasks } = useData()
  const { showLoader, hideLoader } = useLoader()
  const plant = plants.find((p) => p.id === id)
  const plantTasks = tasks.filter((t) => t.plantId === id)

  if (!plant) {
    return (
      <Screen title="Plant" onBack={() => router.back()}>
        <EmptyState icon="search-off" title="Plant not found" />
      </Screen>
    )
  }

  const remove = () =>
    Alert.alert("Delete plant", `Delete ${plant.name} and all its care tasks?`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          if (!user) return
          try {
            showLoader()
            await deletePlant(user.uid, plant.id)
            router.back()
          } catch {
            Alert.alert("Error", "Could not delete the plant.")
          } finally {
            hideLoader()
          }
        }
      }
    ])

  const toggle = (t: CareTask) =>
    (t.status === "completed" ? reopenTask(t.id) : completeTask(t)).catch(() => {})

  return (
    <Screen title={plant.name} subtitle={plant.species} onBack={() => router.back()}>
      {plant.imageUrl ? (
        <Image
          source={{ uri: plant.imageUrl }}
          style={{ width: "100%", height: 200, borderRadius: 18, marginBottom: 16 }}
          resizeMode="cover"
        />
      ) : null}

      <View className="mb-4 rounded-2xl bg-white p-4">
        <Text className="text-emerald-900">📍 Location: {plant.location || "—"}</Text>
        <Text className="mt-1 text-emerald-900">🌱 Planted: {plant.plantingDate}</Text>
        <Text className="mt-1 text-emerald-900">☀️ Light: {plant.light}</Text>
        {plant.wateringTips ? (
          <Text className="mt-1 text-emerald-900">💧 {plant.wateringTips}</Text>
        ) : null}
        {plant.description ? (
          <Text className="mt-2 text-gray-600">{plant.description}</Text>
        ) : null}
      </View>

      <View className="mb-2 flex-row items-center">
        <Text className="flex-1 text-lg font-bold text-emerald-900">Care tasks</Text>
        <Button
          title="+ Add task"
          variant="outline"
          onPress={() =>
            router.push({ pathname: "/tasks/form", params: { plantId: plant.id } } as any)
          }
        />
      </View>
      {plantTasks.length === 0 ? (
        <Text className="mb-4 text-emerald-700">No care tasks yet.</Text>
      ) : (
        plantTasks.map((t) => (
          <TaskItem
            key={t.id}
            task={t}
            onToggle={toggle}
            onPress={() => router.push({ pathname: "/tasks/form", params: { id: t.id } } as any)}
          />
        ))
      )}

      <View className="mt-4">
        <Button
          title="Edit plant"
          onPress={() => router.push({ pathname: "/plants/form", params: { id: plant.id } } as any)}
        />
        <Button title="Delete plant" variant="danger" onPress={remove} />
      </View>
    </Screen>
  )
}

export default PlantDetailScreen
