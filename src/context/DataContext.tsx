import React, { createContext, useEffect, useMemo, useState, ReactNode } from "react"
import { useAuth } from "@/hooks/useAuth"
import { subscribePlants } from "@/service/plant.service"
import { subscribeTasks } from "@/service/task.service"
import { cancelReminders, syncReminders } from "@/service/notification.service"
import { CareTask, Plant } from "@/types"

interface DataContextType {
  plants: Plant[]
  tasks: CareTask[]
  loading: boolean
  error: string | null
}

export const DataContext = createContext<DataContextType>({
  plants: [],
  tasks: [],
  loading: true,
  error: null
})

// Global state: live (real-time) plants + care tasks of the signed-in user
export const DataProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth()
  const uid = user?.uid
  const [plants, setPlants] = useState<Plant[]>([])
  const [tasks, setTasks] = useState<CareTask[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!uid) {
      setPlants([])
      setTasks([])
      setError(null)
      setLoading(false)
      return
    }
    setLoading(true)
    setError(null)
    let plantsReady = false
    let tasksReady = false
    const done = () => {
      if (plantsReady && tasksReady) setLoading(false)
    }
    const failed = (e: Error) => {
      setError(e.message)
      plantsReady = true
      tasksReady = true
      done()
    }
    const offPlants = subscribePlants(
      uid,
      (list) => {
        setPlants(list)
        plantsReady = true
        done()
      },
      failed
    )
    const offTasks = subscribeTasks(
      uid,
      (list) => {
        setTasks(list)
        tasksReady = true
        done()
      },
      failed
    )
    return () => {
      offPlants()
      offTasks()
    }
  }, [uid])

  // Local reminders: keep scheduled notifications in sync with the pending tasks
  useEffect(() => {
    if (loading) return
    if (!uid) {
      cancelReminders().catch(() => {})
      return
    }
    syncReminders(tasks).catch(() => {})
  }, [tasks, loading, uid])

  const value = useMemo(
    () => ({ plants, tasks, loading, error }),
    [plants, tasks, loading, error]
  )
  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}
