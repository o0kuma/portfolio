'use client'

import { useRef, useState, type KeyboardEvent } from 'react'
import { DIVISIONS, NEWS, REVIEWS, formatShortDate, getDivision, type DivisionKey, type NewsCategory, type Review } from '@/lib/lumen/data'
import { Timeline, WeekTable } from './parts'

/** Main-page curriculum: underline tabs → roadmap + weekly timetable. */
export function CurriculumTabs({ initial = 'high' }: { initial?: DivisionKey }) {
  const [key, setKey] = useState<DivisionKey>(initial)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const division = getDivision(key)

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
            id={`lm-tab-${d.key}`}
            aria-selected={d.key === key}
            aria-controls="lm-curr-panel"
            tabIndex={d.key === key ? 0 : -1}
            onClick={() => setKey(d.key)}
          >
            {d.name}
          </button>
        ))}
      </div>
      <div className="curr-grid" id="lm-curr-panel" role="tabpanel" aria-labelledby={`lm-tab-${key}`}>
        <Timeline steps={division.steps} />
        <WeekTable division={division} />
      </div>
    </>
  )
}

export function ReviewCarousel({ reviews = REVIEWS.slice(0, 6) }: { reviews?: Review[] }) {
  const track = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)

  const step = () => {
    const card = track.current?.firstElementChild as HTMLElement | null
    return card ? card.getBoundingClientRect().width + 16 : 0
  }
  const go = (dir: number) => track.current?.scrollBy({ left: dir * step(), behavior: 'smooth' })
  const onScroll = () => {
    const s = step()
    if (!s || !track.current) return
    setIndex(Math.min(reviews.length - 1, Math.round(track.current.scrollLeft / s)))
  }

  return (
    <div className="car rv-in">
      <div className="car-track" ref={track} onScroll={onScroll}>
        {reviews.map((r) => (
          <ReviewCard key={r.who + r.result} review={r} />
        ))}
      </div>
      <div className="car-ctl">
        <button type="button" aria-label="이전 후기" onClick={() => go(-1)}>
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.6" fill="none" />
          </svg>
        </button>
        <button type="button" aria-label="다음 후기" onClick={() => go(1)}>
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.6" fill="none" />
          </svg>
        </button>
        <span className="cnt" aria-live="polite">
          <b>{index + 1}</b> / {reviews.length}
        </span>
        <span className="bar" aria-hidden="true">
          <i style={{ width: `${((index + 1) / reviews.length) * 100}%` }} />
        </span>
      </div>
    </div>
  )
}

export function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="rv">
      <span className="r">{review.result}</span>
      <h3>“{review.title}”</h3>
      <p>{review.body}</p>
      <div className="who">
        <b>{review.who}</b>
        <span>{review.term}</span>
      </div>
    </article>
  )
}

/** 합격 후기 grid with a division filter. */
export function ReviewGrid() {
  const [filter, setFilter] = useState<DivisionKey | 'all'>('all')
  const list = filter === 'all' ? REVIEWS : REVIEWS.filter((r) => r.division === filter)
  return (
    <>
      <div className="ftabs" role="group" aria-label="학부별 후기">
        <button type="button" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>
          전체
        </button>
        {DIVISIONS.map((d) => (
          <button key={d.key} type="button" aria-pressed={filter === d.key} onClick={() => setFilter(d.key)}>
            {d.name}
          </button>
        ))}
      </div>
      <div className="rv-grid" style={{ marginTop: 28 }}>
        {list.map((r) => (
          <ReviewCard key={r.who + r.result} review={r} />
        ))}
      </div>
    </>
  )
}

const CATS: (NewsCategory | '전체')[] = ['전체', '공지', '입시', '자료']

export function NewsBoard() {
  const [cat, setCat] = useState<NewsCategory | '전체'>('전체')
  const list = cat === '전체' ? NEWS : NEWS.filter((n) => n.cat === cat)
  return (
    <>
      <div className="ftabs" role="group" aria-label="소식 분류">
        {CATS.map((c) => (
          <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}>
            {c}
          </button>
        ))}
      </div>
      <ul className="board">
        {list.map((n, i) => (
          <li key={n.title}>
            <a href="#notice" onClick={(e) => e.preventDefault()}>
              <span className="c">{n.cat}</span>
              <span className="t">
                {n.title}
                {cat === '전체' && i < 2 ? <span className="new">N</span> : null}
              </span>
              <time dateTime={n.date}>{formatShortDate(n.date)}</time>
            </a>
          </li>
        ))}
      </ul>
    </>
  )
}

const DEFAULT_GRADE: Record<DivisionKey, string> = { ele: '초5', mid: '중2', high: '고1', intl: 'G9–12' }

/** Booking form. Demo only: validates and shows the confirmation, sends nothing. */
export function ConsultForm({ initial = 'high' }: { initial?: DivisionKey }) {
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
          text: `${data.get('d')} ${data.get('grade')} ${name} 학생 — 데모 화면이라 실제로 접수되지는 않습니다. 접수 완료 문구는 이렇게 보입니다.`,
        })
        f.reset()
      }}
    >
      <div className="fl">
        <span id="lm-div-label">학부</span>
        <div className="seg" role="radiogroup" aria-labelledby="lm-div-label">
          {DIVISIONS.map((d) => (
            <label key={d.key}>
              <input type="radio" name="d" value={d.name} defaultChecked={d.key === initial} />
              <span>{d.name}</span>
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
            {['초4', '초5', '초6', '중1', '중2', '중3', '고1', '고2', '고3', 'G9–12'].map((g) => (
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
        상담 예약하기
      </button>
      <p className={`msg${msg ? (msg.ok ? ' ok' : ' err') : ''}`} role="status">
        {msg?.text}
      </p>
    </form>
  )
}
