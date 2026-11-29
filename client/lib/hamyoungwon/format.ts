/** Timetable types and formatting — no data import, safe for client components. */
const DAY_NAMES = ['일', '월', '화', '수', '목', '금', '토']

/** [day 0=일…6=토, 'HH:MM' start, 'HH:MM' end] */
export type Block = [number, string, string]

export interface ClassRow {
  cls: string
  teacher: string
  blocks: Block[]
  note: string | null
  start: string | null
  end: string | null
}

export interface Grade {
  name: string
  rows: ClassRow[]
  /** Set when `rows` is a shortened preview of a longer list. */
  total?: number
}

export interface Term {
  name: string
  grades: Grade[]
}

/** "월·금 16:50–19:30", grouping days that share the same hours (week starts Monday). */
export function formatBlocks(blocks: Block[]): string[] {
  const byTime = new Map<string, number[]>()
  for (const [day, s, e] of blocks) {
    const k = `${s}–${e}`
    byTime.set(k, [...(byTime.get(k) ?? []), day])
  }
  return [...byTime.entries()].map(([time, days]) => {
    const sorted = [...new Set(days)].sort((a, b) => ((a + 6) % 7) - ((b + 6) % 7))
    return `${sorted.map((d) => DAY_NAMES[d]).join('·')} ${time}`
  })
}

/** "11.07 – 02.27" from ISO dates; null when the site gives no start. */
export function formatPeriod(start: string | null, end: string | null): string | null {
  if (!start) return null
  const f = (iso: string) => iso.slice(5).replace('-', '.')
  return end ? `${f(start)} – ${f(end)}` : `${f(start)} 개강`
}
