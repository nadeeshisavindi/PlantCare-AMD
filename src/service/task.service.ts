import { CareTask, TaskInput } from "@/types"
import { addInterval, todayISO } from "@/utils/date"
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  updateDoc,
  where
} from "firebase/firestore"
import { db } from "./firebase"

const taskCol = collection(db, "tasks")

export const subscribeTasks = (
  uid: string,
  onData: (tasks: CareTask[]) => void,
  onError: (e: Error) => void
) =>
  onSnapshot(
    query(taskCol, where("userId", "==", uid)),
    (snap) => {
      const list = snap.docs.map(
        (d) => ({ id: d.id, ...(d.data() as Omit<CareTask, "id">) }) as CareTask
      )
      list.sort((a, b) => a.dueDate.localeCompare(b.dueDate))
      onData(list)
    },
    onError
  )

export const addTask = (uid: string, data: TaskInput) =>
  addDoc(taskCol, {
    ...data,
    userId: uid,
    status: "pending",
    completedAt: "",
    createdAt: new Date().toISOString()
  })

export const updateTask = (id: string, data: TaskInput) =>
  updateDoc(doc(db, "tasks", id), { ...data })

export const deleteTask = (id: string) => deleteDoc(doc(db, "tasks", id))


export const completeTask = async (task: CareTask) => {
  await updateDoc(doc(db, "tasks", task.id), {
    status: "completed",
    completedAt: new Date().toISOString()
  })
  if (task.recurrenceUnit !== "none") {
    await addDoc(taskCol, {
      userId: task.userId,
      plantId: task.plantId,
      plantName: task.plantName,
      type: task.type,
      title: task.title,
      notes: task.notes,
      dueDate: addInterval(todayISO(), task.recurrenceUnit, task.recurrenceInterval),
      status: "pending",
      completedAt: "",
      recurrenceUnit: task.recurrenceUnit,
      recurrenceInterval: task.recurrenceInterval,
      createdAt: new Date().toISOString()
    })
  }
}

export const reopenTask = (id: string) =>
  updateDoc(doc(db, "tasks", id), { status: "pending", completedAt: "" })
