import { RecurrenceUnit } from "@/types"

const pad = (n: number) => String(n).padStart(2, "0")

export const toISODate = (d: Date) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

export const todayISO = () => toISODate(new Date())

const parts = (s: string) => s.split("-").map(Number) as [number, number, number]

export const isValidDate = (s: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false
  const [y, m, d] = parts(s)
  const dt = new Date(y, m - 1, d)
  return (
    dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d
  )
}

export const addInterval = (
  s: string,
  unit: RecurrenceUnit,
  interval: number
) => {
  const [y, m, d] = parts(s)
  const dt = new Date(y, m - 1, d)
  if (unit === "daily") dt.setDate(dt.getDate() + interval)
  if (unit === "weekly") dt.setDate(dt.getDate() + 7 * interval)
  if (unit === "monthly") dt.setMonth(dt.getMonth() + interval)
  return toISODate(dt)
}

export const daysFromToday = (s: string) => {
  const [y, m, d] = parts(s)
  const now = new Date()
  const t0 = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  return Math.round((new Date(y, m - 1, d).getTime() - t0.getTime()) / 86400000)
}

export const dueLabel = (s: string) => {
  const n = daysFromToday(s)
  if (n < 0) return `Overdue by ${-n} day${n === -1 ? "" : "s"}`
  if (n === 0) return "Due today"
  if (n === 1) return "Due tomorrow"
  return `Due in ${n} days`
}
