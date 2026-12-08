export type CareType = "watering" | "fertilizing" | "pruning"
export type LightLevel = "low" | "medium" | "high"
export type RecurrenceUnit = "none" | "daily" | "weekly" | "monthly"
export type TaskStatus = "pending" | "completed"

export interface Plant {
  id: string
  userId: string
  name: string
  species: string
  imageUrl: string
  description: string
  plantingDate: string // YYYY-MM-DD
  location: string
  light: LightLevel
  wateringTips: string
  createdAt: string
}

export type PlantInput = Omit<Plant, "id" | "userId" | "createdAt">

export interface CareTask {
  id: string
  userId: string
  plantId: string
  plantName: string
  type: CareType
  title: string
  notes: string
  dueDate: string 
  status: TaskStatus
  completedAt: string
  recurrenceUnit: RecurrenceUnit
  recurrenceInterval: number
  createdAt: string
}

export type TaskInput = Omit<
  CareTask,
  "id" | "userId" | "createdAt" | "status" | "completedAt"
>
