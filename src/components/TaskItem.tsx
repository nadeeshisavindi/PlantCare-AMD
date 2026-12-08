import React, { memo } from "react"
import { Text, TouchableOpacity, View } from "react-native"
import { CareTask } from "@/types"
import { daysFromToday, dueLabel } from "@/utils/date"
import { careIcon, Icon } from "./ui"

interface Props {
  task: CareTask
  onToggle: (task: CareTask) => void
  onPress?: (task: CareTask) => void
}

const TaskItem = ({ task, onToggle, onPress }: Props) => {
  const done = task.status === "completed"
  const overdue = !done && daysFromToday(task.dueDate) < 0
  return (
    <TouchableOpacity
      activeOpacity={onPress ? 0.7 : 1}
      onPress={() => onPress?.(task)}
      className="mb-3 flex-row items-center rounded-2xl bg-white p-3"
    >
      <View className="mr-3 h-11 w-11 items-center justify-center rounded-full bg-emerald-100">
        <Icon name={careIcon[task.type]} color="#059669" />
      </View>
      <View className="flex-1">
        <Text
          className={`text-base font-semibold ${done ? "text-gray-400 line-through" : "text-emerald-950"}`}
        >
          {task.title}
        </Text>
        <Text className="text-sm text-emerald-700">{task.plantName}</Text>
        <Text className={`text-xs ${overdue ? "font-bold text-red-500" : "text-gray-500"}`}>
          {done ? "Completed" : dueLabel(task.dueDate)} · {task.dueDate}
          {task.recurrenceUnit !== "none" ? " · repeats" : ""}
        </Text>
      </View>
      <TouchableOpacity onPress={() => onToggle(task)} className="p-1">
        <Icon
          name={done ? "check-circle" : "radio-button-unchecked"}
          size={30}
          color={done ? "#059669" : "#6ee7b7"}
        />
      </TouchableOpacity>
    </TouchableOpacity>
  )
}

export default memo(TaskItem)
