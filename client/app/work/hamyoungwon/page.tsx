import Link from 'next/link'
import { ACADEMY, BASE, DIVISIONS, FEATURES_LEAD, GREETING, NOTICES, TEACHERS, shortDate, splitSeminars, todayKST } from '@/lib/hamyoungwon/data'
import { TIMETABLE, previewTerms } from '@/lib/hamyoungwon/timetable'
import type { DivisionKey } from '@/lib/hamyoungwon/data'
import type { Term } from '@/lib/hamyoungwon/format'
import { Arrow, BigStats, CallBox, Channels, External, Features, SectionHead, TeacherGrid } from './_components/parts'
import { DivisionTimetables, SubscribeButton } from './_components/interactive'

export const metadata = { title: { absolute: '함영원입시전문학원 리뉴얼 시안 · kuuuma 제작 사례' } }
// Seminar status ("신청 받는 중" / "마감") depends on today's date.
export const revalidate = 3600

const HERO_LINES = Array.from({ length: 12 }, (_, i) => i)

export default function HamyoungwonHome() {
  const { open, closed } = splitSeminars(todayKST())
  const next = open[0]
  const preview = Object.fromEntries(DIVISIONS.map((d) => [d.key, previewTerms(TIMETABLE[d.key], 6)])) as Record<DivisionKey, Term[]>

  return (
    <>
      {/* 1. 첫 화면 */}
      <section className="hero">
        <div className="hero-art" aria-hidden="true">
          <svg viewBox="0 0 900 900" fill="none" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="hy-gl" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0" stopColor="#D6B06A" stopOpacity="0" />
                <stop offset=".55" stopColor="#D6B06A" stopOpacity=".55" />
                <stop offset="1" stopColor="#F1D79E" stopOpacity=".1" />
              </linearGradient>
            </defs>
            <g stroke="url(#hy-gl)" strokeWidth="1">
              {HERO_LINES.map((i) => (
                <path
                  key={i}
                  d={`M${i * 40} 900 C ${260 + i * 30} ${640 + i * 10}, ${520 + i * 20} ${520 + i * 20}, 900 ${120 + i * 40}`}
                  style={{ animationDelay: `${i * 0.08}s` }}
                />
              ))}
            </g>
          </svg>
        </div>
        <div className="wordmark" aria-hidden="true">
          Since 2004
        </div>
        <div className="wrap">
          <p className="tag">대치동 · {ACADEMY.founded}년 개원</p>
          <h1>
            믿을 수 있는
            <br />
            <span className="g">영어 교육</span>의 시작.
          </h1>
          <p className="lead">{GREETING.body}</p>
          <div className="cta">
            <Link href={`${BASE}/courses`} className="btn btn-gold">
              강의 시간표 보기 <Arrow />
            </Link>
            <a href={ACADEMY.levelTestUrl} target="_blank" rel="noopener" className="btn btn-ghost">
              레벨 테스트 신청 <External />
            </a>
          </div>
          {next ? (
            <div className="notice">
              <span className="badge">설명회</span>
              <span>
                {shortDate(next.date)}({next.dow}) {next.title}
              </span>
              <Link href={`${BASE}/news#seminars`}>자세히</Link>
            </div>
          ) : null}
        </div>
        <div className="wrap">
          <nav className="tt" aria-label="학부별 시간표">
            {DIVISIONS.map((d) => (
              <Link key={d.key} href={`${BASE}/courses?d=${d.key}`} className={d.key === 'hafs' ? 'on' : undefined}>
                <span>
                  <b>{d.name}</b>
                  <small className={d.target ? 'ko' : undefined}>{d.target ?? d.en}</small>
                </span>
                <span className="ar" aria-hidden="true">
                  →
                </span>
              </Link>
            ))}
          </nav>
        </div>
      </section>

      {/* 2. 학원의 특징 */}
      <section className="sec" id="why">
        <div className="wrap">
          <SectionHead
            k="Why Hahm Young Won"
            title={
              <>
                함영원영어학원의
                <br />
                특징
              </>
            }
            lead={FEATURES_LEAD}
          />
          <div className="why2">
            <BigStats />
            <Features />
          </div>
        </div>
      </section>

      {/* 3. 강의 시간표 */}
      <section className="sec curr" id="curr">
        <div className="wrap">
          <SectionHead
            k="Timetable"
            title={
              <>
                학부별
                <br />
                강의 시간표
              </>
            }
            lead="시간표를 확인하시고 편하게 문의 바랍니다."
          />
          <DivisionTimetables data={preview} />
        </div>
      </section>

      {/* 4. 강사진 */}
      <section className="sec" id="teachers">
        <div className="wrap">
          <SectionHead
            k="Teachers"
            title={
              <>
                풍부한 경험과 전문성을
                <br />
                갖춘 강사진
              </>
            }
            lead="풍부한 경험과 전문성을 갖춘 강사진이 학생들의 영어 실력 향상을 위해 최선을 다합니다."
          />
          <TeacherGrid teachers={TEACHERS.slice(0, 8)} />
          <div className="curr-cta">
            <Link href={`${BASE}/about#teachers`} className="btn btn-ghost">
              강사진 {TEACHERS.length}명 모두 보기 <Arrow />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. 설명회 + 공지 */}
      <section className="sec curr" id="news">
        <div className="wrap dx">
          <div className="ev-box rv-in">
            <h3>
              입시설명회 <Link href={`${BASE}/news#seminars`}>전체 일정</Link>
            </h3>
            <div style={{ margin: '4px 0 6px' }}>
              <SubscribeButton />
            </div>
            {[...open, ...closed].slice(0, 4).map((s) => {
              const isOpen = open.includes(s)
              return (
                <div className="ev" key={s.title + s.date}>
                  <div className="d">
                    <b className="num">{s.date.slice(8)}</b>
                    <small>
                      {Number(s.date.slice(5, 7))}월 {s.dow}
                    </small>
                  </div>
                  <div>
                    <p>{s.title}</p>
                  </div>
                  <span className={`st${isOpen ? ' hot' : ''}`}>{isOpen ? '신청 받는 중' : '마감'}</span>
                </div>
              )
            })}
          </div>
          <div className="ev-box rv-in">
            <h3>
              공지사항 <Link href={`${BASE}/news#notice`}>더 보기</Link>
            </h3>
            <ul className="news-l">
              {NOTICES.slice(0, 6).map((n) => (
                <li key={n.title}>
                  <Link href={`${BASE}/news#notice`}>
                    <span className="c">{n.tag ?? '공지'}</span>
                    <span>{n.title}</span>
                    <time dateTime={n.date}>{shortDate(n.date)}</time>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 6. 상담 · 채널 */}
      <section className="sec cs" id="cs">
        <div className="wrap">
          <SectionHead
            k="Contact"
            title={
              <>
                상담과 레벨 테스트,
                <br />
                편한 방법으로 시작하세요.
              </>
            }
          />
          <div className="contact">
            <CallBox />
            <Channels />
          </div>
        </div>
      </section>

      <div className="outro" aria-hidden="true">
        <div className="marq">
          {['Since 2004.', '함영원.', 'Daechi.', 'English.', 'Since 2004.', '함영원.', 'Daechi.', 'English.'].map((w, i) => (
            <span key={i}>{w}</span>
          ))}
        </div>
      </div>
    </>
  )
}
