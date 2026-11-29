import Link from 'next/link'
import type { ReactNode } from 'react'
import { DIVISIONS, PILLARS, type Division, type Step, type Week } from '@/lib/lumen/data'

export function Mark({ size = 26, thin = false }: { size?: number; thin?: boolean }) {
  const w = thin ? 0.4 : 1.4
  return (
    <svg width={size} height={size} viewBox="0 0 26 26" aria-hidden="true">
      <path d="M13 1v24M1 13h24M4.5 4.5l17 17M21.5 4.5l-17 17" stroke="#D6B06A" strokeWidth={w} />
      <circle cx="13" cy="13" r="4" fill={thin ? 'none' : '#0A1120'} stroke="#F1D79E" strokeWidth={w} />
    </svg>
  )
}

export function Arrow({ dir = 'right' }: { dir?: 'right' | 'left' }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      {dir === 'right' ? (
        <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" fill="none" />
      ) : (
        <path d="M14 8H3M7 4L3 8l4 4" stroke="currentColor" strokeWidth="1.6" fill="none" />
      )}
    </svg>
  )
}

/** Centered section heading (label, title, optional lead). */
export function SectionHead({ k, title, lead }: { k: string; title: ReactNode; lead?: ReactNode }) {
  return (
    <div className="sh rv-in">
      <p className="k">{k}</p>
      <h2>{title}</h2>
      {lead ? <p>{lead}</p> : null}
    </div>
  )
}

/** Left-aligned heading used on the inner pages. */
export function LeftHead({ k, title, lead, children }: { k: string; title: ReactNode; lead?: ReactNode; children?: ReactNode }) {
  return (
    <div className="lh rv-in">
      <div>
        <p className="k">{k}</p>
        <h2>{title}</h2>
      </div>
      {lead ? <p>{lead}</p> : null}
      {children}
    </div>
  )
}

export function PageHead({
  crumb,
  title,
  desc,
  word,
  tabs,
  active,
}: {
  crumb: string
  title: string
  desc: string
  word: string
  tabs?: { label: string; href: string; key: string }[]
  active?: string
}) {
  return (
    <section className="ph">
      <span className="ph-word" aria-hidden="true">
        {word}
      </span>
      <div className="wrap">
        <nav className="crumb" aria-label="현재 위치">
          <Link href="/work/lumen">홈</Link>
          <span aria-hidden="true">/</span>
          <span>{crumb}</span>
        </nav>
        <h1>{title}</h1>
        <p className="desc">{desc}</p>
        {tabs ? (
          <nav className="subtabs" aria-label={`${crumb} 메뉴`}>
            {tabs.map((t) =>
              t.href.startsWith('#') ? (
                <a key={t.key} href={t.href}>
                  {t.label}
                </a>
              ) : (
                <Link key={t.key} href={t.href} scroll={false} aria-current={active === t.key ? 'page' : undefined}>
                  {t.label}
                </Link>
              ),
            )}
          </nav>
        ) : (
          <div style={{ height: 'clamp(40px,6vw,64px)' }} />
        )}
      </div>
    </section>
  )
}

export function Venn() {
  return (
    <div className="venn rv-in" role="img" aria-label="수능과 내신, 두 원이 겹치는 자리에 루멘">
      <div className="c c1">
        <b>수능</b>
        <span>논리로 읽는 독해</span>
      </div>
      <div className="c c2">
        <b>내신</b>
        <span>학교별 기출 전략</span>
      </div>
      <div className="mid">
        <b>LUMEN</b>
      </div>
    </div>
  )
}

export function Pillars() {
  return (
    <ul className="pillars rv-in">
      {PILLARS.map(([n, h, p]) => (
        <li key={n}>
          <span className="n">{n}</span>
          <div>
            <h3>{h}</h3>
            <p>{p}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

export function Timeline({ steps }: { steps: Step[] }) {
  return (
    <ol className="tl">
      {steps.map(([label, grade, title, body, chips]) => (
        <li key={label}>
          <div className="meta">
            <b>{label}</b>
            <span>{grade}</span>
          </div>
          <h3>{title}</h3>
          <p>{body}</p>
          <div className="chips">
            {chips.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        </li>
      ))}
    </ol>
  )
}

const DAYS = ['월', '화', '수', '목', '금', '토']

export function WeekTable({ division }: { division: Division }) {
  const week: Week = division.week
  const times = Object.keys(week).sort()
  return (
    <div className="week">
      <div className="week-h">
        <h3>{division.name} 주간 수업</h3>
        <span>예시 시간표</span>
      </div>
      <div className="week-scroll">
        <table className="wk">
          <caption className="sr">{division.name} 예시 시간표</caption>
          <thead>
            <tr>
              <th scope="col">시간</th>
              {DAYS.map((d) => (
                <th scope="col" key={d}>
                  {d}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {times.map((t) => (
              <tr key={t}>
                <td>{t}</td>
                {week[t].map((cell, i) => (
                  <td key={i}>{cell ? <div className={`cls ${cell[0]}`}>{cell.slice(2)}</div> : null}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="week-f">
        {division.foot.map((f) => {
          const [head, ...rest] = f.split(' ')
          return (
            <span key={f}>
              <b>{head}</b> {rest.join(' ')}
            </span>
          )
        })}
      </div>
    </div>
  )
}

export function Branches() {
  return (
    <div className="branches rv-in">
      {DIVISIONS.map((d) => (
        <div className="br" key={d.key}>
          <span className="dv">
            {d.name} · {d.campus}
          </span>
          <span className="tel">{d.phone}</span>
          <div className="acts">
            {/* Demo: no real KakaoTalk channel, so this opens the booking form. */}
            <Link href={`/work/lumen/consult?d=${d.key}#form`} className="kk">
              카카오톡 상담
            </Link>
            <a href={`tel:${d.phone.replace(/-/g, '')}`}>전화</a>
          </div>
        </div>
      ))}
    </div>
  )
}
