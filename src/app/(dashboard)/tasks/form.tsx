import { useEffect, useState } from "react"
import { Alert, ScrollView, Text, TouchableOpacity, View } from "react-native"
import { useLocalSearchParams, useRouter } from "expo-router"
import { Button, careLabel, EmptyState, Field, Screen, Segmented } from "@/components/ui"
import { useAuth } from "@/hooks/useAuth"
import { useData } from "@/hooks/useData"
import { useLoader } from "@/hooks/useLoader"
import { addTask, deleteTask, updateTask } from "@/service/task.service"
import { CareType, RecurrenceUnit } from "@/types"
import { isValidDate, todayISO } from "@/utils/date"

const TaskFormScreen = () => {
  const router = useRouter()
  const { id, plantId: presetPlant } = useLocalSearchParams<{ id?: string; plantId?: string }>()
  const { user } = useAuth()
  const { plants, tasks } = useData()
  const { showLoader, hideLoader } = useLoader()
  const editing = tasks.find((t) => t.id === id)

  const [plantId, setPlantId] = useState(presetPlant ?? "")
  const [type, setType] = useState<CareType>("watering")
  const [title, setTitle] = useState("")
  const [dueDate, setDueDate] = useState(todayISO())
  const [notes, setNotes] = useState("")
  const [unit, setUnit] = useState<RecurrenceUnit>("none")
  const [interval, setIntervalText] = useState("1")
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (!editing) return
    setPlantId(editing.plantId)
    setType(editing.type)
    setTitle(editing.title)
    setDueDate(editing.dueDate)
    setNotes(editing.notes)
    setUnit(editing.recurrenceUnit)
    setIntervalText(String(editing.recurrenceInterval))
  }, [editing?.id])

  if (plants.length === 0) {
    return (
      <Screen title="Care Task" onBack={() => router.back()}>
        <EmptyState icon="local-florist" title="Add a plant first" message="Care tasks belong to a plant." />
      </Screen>
    )
  }

  const save = async () => {
    const plant = plants.find((p) => p.id === plantId)
    const n = Number(interval)
    const e: Record<string, string> = {}
    if (!plant) e.plant = "Select a plant"
    if (!isValidDate(dueDate)) e.dueDate = "Use format YYYY-MM-DD"
    if (unit !== "none" && (!Number.isInteger(n) || n < 1 || n > 365))
      e.interval = "Enter a number between 1 and 365"
    setErrors(e)
    if (Object.keys(e).length || !plant || !user) return

    const data = {
      plantId: plant.id,
      plantName: plant.name,
      type,
      title: title.trim() || `${careLabel[type]} – ${plant.name}`,
      notes: notes.trim(),
      dueDate,
      recurrenceUnit: unit,
      recurrenceInterval: unit === "none" ? 1 : n
    }
    try {
      showLoader()
      if (editing) await updateTask(editing.id, data)
      else await addTask(user.uid, data)
      router.back()
    } catch {
      Alert.alert("Error", "Could not save the task. Please try again.")
    } finally {
      hideLoader()
    }
  }

  const remove = () =>
    Alert.alert("Delete task", "Delete this care task?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          if (!editing) return
          try {
            showLoader()
            await deleteTask(editing.id)
            router.back()
          } catch {
            Alert.alert("Error", "Could not delete the task.")
          } finally {
            hideLoader()
          }
        }
      }
    ])

  return (
    <Screen title={editing ? "Edit Task" : "New Task"} onBack={() => router.back()}>
      <Text className="mb-1 font-semibold text-emerald-900">Plant *</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-1">
        {plants.map((p) => {
          const active = p.id === plantId
          return (
            <TouchableOpacity
              key={p.id}
              onPress={() => setPlantId(p.id)}
              className={`mr-2 rounded-full border px-4 py-2 ${active ? "border-emerald-600 bg-emerald-600" : "border-emerald-300 bg-white"}`}
            >
              <Text className={active ? "font-semibold text-white" : "text-emerald-800"}>{p.name}</Text>
            </TouchableOpacity>
          )
        })}
      </ScrollView>
      <View className="mb-4">
        {errors.plant ? <Text className="text-sm text-red-500">{errors.plant}</Text> : null}
      </View>

      <Segmented
        label="Care type"
        value={type}
        onChange={setType}
        options={[
          { value: "watering", label: "Watering" },
          { value: "fertilizing", label: "Fertilizing" },
          { value: "pruning", label: "Pruning" }
        ]}
      />
      <Field label="Title (optional)" value={title} onChangeText={setTitle} placeholder="Auto-filled if empty" />
      <Field label="Due date *" value={dueDate} onChangeText={setDueDate} placeholder="YYYY-MM-DD" error={errors.dueDate} />
      <Segmented
        label="Repeat"
        value={unit}
        onChange={setUnit}
        options={[
          { value: "none", label: "Never" },
          { value: "daily", label: "Daily" },
          { value: "weekly", label: "Weekly" },
          { value: "monthly", label: "Monthly" }
        ]}
      />
      {unit !== "none" ? (
        <Field
          label={`Every how many ${unit === "daily" ? "days" : unit === "weekly" ? "weeks" : "months"}?`}
          value={interval}
          onChangeText={setIntervalText}
          keyboardType="number-pad"
          error={errors.interval}
        />
      ) : null}
      <Field label="Notes" value={notes} onChangeText={setNotes} placeholder="Optional notes" multiline />
      <Button title={editing ? "Save changes" : "Create task"} onPress={save} />
      {editing ? <Button title="Delete task" variant="danger" onPress={remove} /> : null}
    </Screen>
  )
}

export default TaskFormScreen
