'use client'

import Link from 'next/link'
import { useRef, useState, type KeyboardEvent } from 'react'
import { BASE, DIVISIONS, type DivisionKey } from '@/lib/hamyoungwon/data'
import { formatBlocks, formatPeriod, type Term } from '@/lib/hamyoungwon/format'

/** One division's timetable: term tabs → grade buttons → class list. */
export function TimetableView({ terms, limit, moreHref }: { terms: Term[]; limit?: number; moreHref?: string }) {
  const firstTerm = Math.max(0, terms.findIndex((t) => t.name === '2학기'))
  const [ti, setTi] = useState(firstTerm)
  const [gi, setGi] = useState(0)
  const term = terms[ti]
  const grade = term?.grades[Math.min(gi, term.grades.length - 1)]
  if (!term || !grade) return <p className="ttv-empty">등록된 시간표가 없습니다.</p>
  const rows = limit ? grade.rows.slice(0, limit) : grade.rows

  return (
    <div>
      {terms.length > 1 ? (
        <div className="ttv-terms" role="group" aria-label="학기 선택">
          {terms.map((t, i) => (
            <button
              key={t.name}
              type="button"
              aria-pressed={i === ti}
              onClick={() => {
                setTi(i)
                setGi(0)
              }}
            >
              {t.name}
            </button>
          ))}
        </div>
      ) : null}
      <div className="ttv-grades" role="group" aria-label="학년 선택">
        {term.grades.map((g, i) => (
          <button key={g.name} type="button" aria-pressed={g === grade} onClick={() => setGi(i)}>
            {g.name}
            <small>{g.total ?? g.rows.length}</small>
          </button>
        ))}
      </div>
      <div className="cls-head" aria-hidden="true">
        <span>반</span>
        <span>강사</span>
        <span>요일 · 시간</span>
        <span>비고</span>
      </div>
      <ul className="cls-list">
        {rows.map((r, i) => {
          const period = formatPeriod(r.start, r.end)
          return (
            <li key={`${r.cls}-${r.teacher}-${i}`}>
              <span className="n">{r.cls}</span>
              <span className="t">{r.teacher}</span>
              <span className="w">
                {formatBlocks(r.blocks).map((b) => (
                  <span key={b}>{b}</span>
                ))}
              </span>
              <span className="x">
                {period ? (
                  <span className="p">
                    {period}
                    <br />
                  </span>
                ) : null}
                {r.note}
              </span>
            </li>
          )
        })}
      </ul>
      {limit && (grade.total ?? grade.rows.length) > limit && moreHref ? (
        <div className="ttv-more">
          <span>
            {term.name} {grade.name} · 전체 {grade.total ?? grade.rows.length}개 반 중 {limit}개
          </span>
          <Link href={moreHref}>전체 시간표 보기 →</Link>
        </div>
      ) : null}
    </div>
  )
}

/** Event the site chrome listens to, so any page can open the 설명회 알림 dialog. */
export const SUBSCRIBE_EVENT = 'hyw:subscribe'

export function SubscribeButton() {
  return (
    <button type="button" className="sub-btn" onClick={() => window.dispatchEvent(new Event(SUBSCRIBE_EVENT))}>
      <svg width="15" height="15" viewBox="0 0 20 20" aria-hidden="true">
        <path d="M3 5h14v10H3zM3 5l7 6 7-6" stroke="currentColor" strokeWidth="1.5" fill="none" />
      </svg>
      설명회 알림 받기
    </button>
  )
}

/** Main page: division tabs over a short timetable preview. */
export function DivisionTimetables({ data }: { data: Record<DivisionKey, Term[]> }) {
  const [key, setKey] = useState<DivisionKey>('mid')
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  const onKey = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    const i = DIVISIONS.findIndex((d) => d.key === key)
    const next = DIVISIONS[(i + (e.key === 'ArrowRight' ? 1 : -1) + DIVISIONS.length) % DIVISIONS.length]
    setKey(next.key)
    tabs.current[DIVISIONS.indexOf(next)]?.focus()
  }

  return (
    <>
      <div className="utabs" role="tablist" aria-label="학부 선택" onKeyDown={onKey}>
        {DIVISIONS.map((d, i) => (
          <button
            key={d.key}
            ref={(el) => {
              tabs.current[i] = el
            }}
            type="button"
            role="tab"
            id={`hy-tab-${d.key}`}
            aria-selected={d.key === key}
            aria-controls="hy-tt-panel"
            tabIndex={d.key === key ? 0 : -1}
            onClick={() => setKey(d.key)}
          >
            {d.name}
          </button>
        ))}
      </div>
      <div id="hy-tt-panel" role="tabpanel" aria-labelledby={`hy-tab-${key}`}>
        <TimetableView key={key} terms={data[key]} limit={6} moreHref={`${BASE}/courses?d=${key}`} />
      </div>
    </>
  )
}

const DEFAULT_GRADE: Record<DivisionKey, string> = { ele: '초5', mid: '중2', high: '고1', hafs: '중1' }

/** Booking form proposed for the renewal. Preview only: validates, sends nothing. */
export function ConsultForm({ initial = 'mid' }: { initial?: DivisionKey }) {
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)

  return (
    <form
      className="f rv-in"
      id="form"
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        const f = e.currentTarget
        const data = new FormData(f)
        const name = String(data.get('name') ?? '').trim()
        const tel = String(data.get('tel') ?? '').replace(/\D/g, '')
        if (!name) {
          setMsg({ ok: false, text: '학생 이름을 적어 주세요.' })
          ;(f.elements.namedItem('name') as HTMLInputElement | null)?.focus()
          return
        }
        if (tel.length < 10 || tel.length > 11) {
          setMsg({ ok: false, text: '연락처를 숫자 10~11자리로 적어 주세요.' })
          ;(f.elements.namedItem('tel') as HTMLInputElement | null)?.focus()
          return
        }
        if (!data.get('ok')) {
          setMsg({ ok: false, text: '개인정보 수집·이용 동의가 필요합니다.' })
          return
        }
        setMsg({
          ok: true,
          text: `${data.get('d')} ${data.get('grade')} ${name} 학생 — 리뉴얼 시안 화면이라 실제로 접수되지는 않습니다. 접수 완료 문구는 이렇게 보입니다.`,
        })
        f.reset()
      }}
    >
      <div className="fl">
        <span id="hy-div-label">학부</span>
        <div className="seg" role="radiogroup" aria-labelledby="hy-div-label">
          {DIVISIONS.map((d) => (
            <label key={d.key}>
              <input type="radio" name="d" value={d.name} defaultChecked={d.key === initial} />
              <span>{d.key === 'hafs' ? '외대부고' : d.name}</span>
            </label>
          ))}
        </div>
      </div>
      <div className="row">
        <label className="fl">
          학생 이름
          <input name="name" autoComplete="off" placeholder="홍길동" />
        </label>
        <label className="fl">
          학년
          <select name="grade" defaultValue={DEFAULT_GRADE[initial]}>
            {['초4', '초5', '초6', '중1', '중2', '중3', '고1', '고2'].map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="row">
        <label className="fl">
          보호자 연락처
          <input name="tel" inputMode="tel" autoComplete="off" placeholder="010-0000-0000" />
        </label>
        <label className="fl">
          희망 일정
          <select name="when">
            {['평일 오후', '평일 저녁', '토요일 오전', '토요일 오후'].map((w) => (
              <option key={w}>{w}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="agree">
        <input type="checkbox" name="ok" /> 상담을 위한 개인정보 수집·이용에 동의합니다.
      </label>
      <button type="submit" className="btn btn-gold">
        상담 신청하기
      </button>
      <p className={`msg${msg ? (msg.ok ? ' ok' : ' err') : ''}`} role="status">
        {msg?.text}
      </p>
    </form>
  )
}
