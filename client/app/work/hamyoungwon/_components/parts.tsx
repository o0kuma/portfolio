import Link from 'next/link'
import type { ReactNode } from 'react'
import { ACADEMY, BASE, DIVISIONS, FEATURES, STATS, shortDate, type Notice, type Seminar, type Teacher } from '@/lib/hamyoungwon/data'

export function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" fill="none" />
    </svg>
  )
}

export function External() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" style={{ display: 'inline-block', verticalAlign: '-1px' }}>
      <path d="M4 2h6v6M10 2L3 9" stroke="currentColor" strokeWidth="1.4" fill="none" />
    </svg>
  )
}

/** Text wordmark. The academy's own logo isn't used in the preview. */
export function Wordmark({ withSub = true }: { withSub?: boolean }) {
  return (
    <span className="mark-word">
      {ACADEMY.short}
      {withSub ? <small>입시전문학원</small> : null}
    </span>
  )
}

export function SectionHead({ k, title, lead }: { k: string; title: ReactNode; lead?: ReactNode }) {
  return (
    <div className="sh rv-in">
      <p className="k">{k}</p>
      <h2>{title}</h2>
      {lead ? <p>{lead}</p> : null}
    </div>
  )
}

export function LeftHead({ k, title, lead }: { k: string; title: ReactNode; lead?: ReactNode }) {
  return (
    <div className="lh rv-in">
      <div>
        <p className="k">{k}</p>
        <h2>{title}</h2>
      </div>
      {lead ? <p>{lead}</p> : null}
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
          <Link href={BASE}>홈</Link>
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

export function BigStats() {
  return (
    <ul className="bigstats rv-in">
      {STATS.map(([n, unit, label]) => (
        <li key={label}>
          <b>
            {n}
            <small>{unit}</small>
          </b>
          <span>{label}</span>
        </li>
      ))}
    </ul>
  )
}

export function Features() {
  return (
    <ul className="pillars rv-in">
      {FEATURES.map(([h, p], i) => (
        <li key={h}>
          <span className="n">{String(i + 1).padStart(2, '0')}</span>
          <div>
            <h3>{h}</h3>
            <p>{p}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

export function TeacherCard({ t }: { t: Teacher }) {
  const label = t.name.replace(/T$/, '')
  return (
    <article className="tc">
      <span className="mono" aria-hidden="true">
        {label.slice(0, 1)}
      </span>
      <h3>{t.name.endsWith('T') ? `${label} 선생님` : t.name}</h3>
      <ul>
        {t.edu.map((e) => (
          <li key={e} className="e">
            {e}
          </li>
        ))}
        {t.career.map((c) => (
          <li key={c}>{c}</li>
        ))}
        {t.edu.length + t.career.length === 0 ? <li className="e">약력 준비 중</li> : null}
      </ul>
    </article>
  )
}

export function TeacherGrid({ teachers }: { teachers: Teacher[] }) {
  return (
    <div className="tgrid rv-in">
      {teachers.map((t) => (
        <TeacherCard key={t.slug} t={t} />
      ))}
    </div>
  )
}

const DIV_NAME = Object.fromEntries(DIVISIONS.map((d) => [d.key, d.name]))

export function SeminarList({ open, closed }: { open: Seminar[]; closed: Seminar[] }) {
  return (
    <ul className="sem rv-in">
      {open.map((s) => (
        <SeminarRow key={s.title + s.date} s={s} open />
      ))}
      {closed.map((s) => (
        <SeminarRow key={s.title + s.date} s={s} open={false} />
      ))}
    </ul>
  )
}

function SeminarRow({ s, open }: { s: Seminar; open: boolean }) {
  return (
    <li className={open ? undefined : 'closed'}>
      <div className="d">
        <b>{shortDate(s.date).slice(3)}</b>
        <small>
          {Number(s.date.slice(5, 7))}월 · {s.dow}
        </small>
      </div>
      <div>
        <p>{s.title}</p>
        <div className="tags">
          {s.divisions.map((d) => (
            <span key={d}>{DIV_NAME[d]}</span>
          ))}
        </div>
      </div>
      <span className={`st${open ? ' open' : ''}`}>{open ? '신청 받는 중' : '신청 마감'}</span>
    </li>
  )
}

export function NoticeList({ notices }: { notices: Notice[] }) {
  return (
    <ul className="board">
      {notices.map((n) => (
        <li key={n.title + n.date}>
          <a href={`${ACADEMY_NOTICES}`} target="_blank" rel="noopener">
            <span className="c">공지</span>
            <span className="t">
              {n.tag === '중요' ? <span className="tag imp">중요</span> : null}
              {n.tag === '마감' ? <span className="tag end">마감</span> : null}
              {n.title}
            </span>
            <time dateTime={n.date}>{shortDate(n.date)}</time>
          </a>
        </li>
      ))}
    </ul>
  )
}

/** Notices open on the academy's current site (the preview has no notice pages of its own). */
const ACADEMY_NOTICES = 'https://hamyoungwon.com/all/notices'

export function CallBox() {
  return (
    <div className="callbox rv-in">
      <span className="k">상담 문의</span>
      <a href={ACADEMY.tel} className="big">
        {ACADEMY.phone}
      </a>
      <div className="acts">
        <a href={ACADEMY.kakaoUrl} target="_blank" rel="noopener" className="btn btn-sm kk">
          카카오톡 상담
        </a>
        <a href={ACADEMY.levelTestUrl} target="_blank" rel="noopener" className="btn btn-sm btn-gold">
          레벨 테스트 신청 <External />
        </a>
      </div>
      <dl>
        <dt>주소</dt>
        <dd>
          {ACADEMY.address}
          <br />
          <span style={{ color: 'var(--ink-3)' }}>{ACADEMY.addressNote}</span>
        </dd>
        {ACADEMY.hours.map(([d, h]) => (
          <FragmentRow key={d} d={d} h={h} />
        ))}
      </dl>
    </div>
  )
}

function FragmentRow({ d, h }: { d: string; h: string }) {
  return (
    <>
      <dt>{d}</dt>
      <dd>{h}</dd>
    </>
  )
}

export function Channels() {
  return (
    <div className="channels rv-in">
      {ACADEMY.channels.map((c) => (
        <a key={c.name} href={c.url} target="_blank" rel="noopener">
          <b>
            {c.name} <External />
          </b>
          <span>{c.desc}</span>
        </a>
      ))}
    </div>
  )
}
