/**
 * The academy's public timetable, collected from hamyoungwon.com's teacher
 * pages and grouped as division → term → grade → classes.
 * Import this only from server components; pass slices down as props.
 */
import raw from './timetable.json'
import type { DivisionKey } from './data'
import type { Term } from './format'

export const TIMETABLE = raw as unknown as Record<DivisionKey, Term[]>

/** The term a visitor most likely wants first: the current semester. */
export function currentTerm(terms: Term[]): Term {
  return terms.find((t) => t.name === '2학기') ?? terms[0]
}

/** Teachers who teach at least one class in the division, in timetable order. */
export function teachersOf(division: DivisionKey): string[] {
  const names = new Set<string>()
  for (const term of TIMETABLE[division] ?? []) for (const g of term.grades) for (const r of g.rows) names.add(r.teacher)
  return [...names]
}

/** A light copy for previews: at most `n` rows per grade, with the real count kept in `total`. */
export function previewTerms(terms: Term[], n: number): Term[] {
  return terms.map((t) => ({ ...t, grades: t.grades.map((g) => ({ name: g.name, rows: g.rows.slice(0, n), total: g.rows.length })) }))
}
