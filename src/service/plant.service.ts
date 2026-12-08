import { Plant, PlantInput } from "@/types"
import {
  addDoc,
  collection,
  doc,
  getDocs,
  onSnapshot,
  query,
  updateDoc,
  where,
  writeBatch
} from "firebase/firestore"
import { db } from "./firebase"

const plantCol = collection(db, "plants")
const taskCol = collection(db, "tasks")

export const subscribePlants = (
  uid: string,
  onData: (plants: Plant[]) => void,
  onError: (e: Error) => void
) =>
  onSnapshot(
    query(plantCol, where("userId", "==", uid)),
    (snap) => {
      const list = snap.docs.map(
        (d) => ({ id: d.id, ...(d.data() as Omit<Plant, "id">) }) as Plant
      )
      list.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      onData(list)
    },
    onError
  )

export const addPlant = (uid: string, data: PlantInput) =>
  addDoc(plantCol, { ...data, userId: uid, createdAt: new Date().toISOString() })

export const updatePlant = (id: string, data: PlantInput) =>
  updateDoc(doc(db, "plants", id), { ...data })


export const deletePlant = async (uid: string, id: string) => {
  const tasks = await getDocs(
    query(taskCol, where("userId", "==", uid), where("plantId", "==", id))
  )
  const batch = writeBatch(db)
  tasks.docs.forEach((t) => batch.delete(t.ref))
  batch.delete(doc(db, "plants", id))
  await batch.commit()
}
