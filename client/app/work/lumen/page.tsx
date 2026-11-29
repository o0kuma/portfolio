import Link from 'next/link'
import { DIVISIONS, EVENTS, LUMEN_BASE, NEWS, STATS, VIDEOS, formatShortDate } from '@/lib/lumen/data'
import { Arrow, Branches, Mark, Pillars, SectionHead, Venn } from './_components/parts'
import { CurriculumTabs, ReviewCarousel } from './_components/interactive'

export const metadata = { title: { absolute: '루멘 입시영어 · kuuuma 제작 사례' } }

const HERO_LINES = Array.from({ length: 12 }, (_, i) => i)

export default function LumenHome() {
  return (
    <>
      {/* 1. 첫 화면 */}
      <section className="hero">
        <div className="hero-art" aria-hidden="true">
          <svg viewBox="0 0 900 900" fill="none" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="lm-gl" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0" stopColor="#D6B06A" stopOpacity="0" />
                <stop offset=".55" stopColor="#D6B06A" stopOpacity=".55" />
                <stop offset="1" stopColor="#F1D79E" stopOpacity=".1" />
              </linearGradient>
            </defs>
            <g stroke="url(#lm-gl)" strokeWidth="1">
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
          Lumen
        </div>
        <div className="wrap">
          <p className="tag">대치동 · 2014년부터</p>
          <h1>
            읽는 힘이 점수가 되기까지,
            <br />
            <span className="g">대치동 상위권 영어</span>의<br className="mbr" /> 처음과 끝.
          </h1>
          <p className="lead">초등 원서 독해부터 내신, 수능, 국제학교 입시까지. 학년마다 다음에 치를 시험을 기준으로 수업을 짭니다.</p>
          <div className="cta">
            <Link href={`${LUMEN_BASE}/courses`} className="btn btn-gold">
              학부별 과정 보기 <Arrow />
            </Link>
            <a href="#dx" className="btn btn-ghost">
              무료 진단 테스트
            </a>
          </div>
          <div className="notice">
            <span className="badge">설명회</span>
            <span>12.13(토) 예비 고1 내신 대비반 · 남은 자리 14석</span>
            <Link href={`${LUMEN_BASE}/news#events`}>자세히</Link>
          </div>
        </div>
        <div className="wrap">
          <nav className="tt" aria-label="학부별 시간표">
            {DIVISIONS.map((d) => (
              <Link key={d.key} href={`${LUMEN_BASE}/courses?d=${d.key}#week`} className={d.key === 'high' ? 'on' : undefined}>
                <span>
                  <b>{d.name} 시간표</b>
                  <small>{d.en}</small>
                </span>
                <span className="ar" aria-hidden="true">
                  →
                </span>
              </Link>
            ))}
          </nav>
        </div>
      </section>

      {/* 2. 왜 루멘 */}
      <section className="sec" id="why">
        <div className="wrap">
          <SectionHead
            k="Why Lumen"
            title={
              <>
                목표는 둘입니다.
                <br />
                수능 1등급, 내신 1등급.
              </>
            }
            lead="두 시험은 따로 준비하면 둘 다 놓칩니다. 같은 독해력 위에 학교별 내신 전략을 얹는 것이 루멘의 방식입니다."
          />
          <div className="why">
            <Venn />
            <Pillars />
          </div>
        </div>
      </section>

      {/* 3. 학부별 과정 */}
      <section className="sec curr" id="curr">
        <div className="wrap">
          <SectionHead
            k="Curriculum"
            title={
              <>
                진학 목표에 따라
                <br />
                이어지는 과정
              </>
            }
            lead="학부를 고르면 단계별 과정과 한 주의 수업 구성이 바로 보입니다."
          />
          <CurriculumTabs />
          <div className="curr-cta">
            <Link href={`${LUMEN_BASE}/courses`} className="btn btn-gold">
              학부별 과정 자세히
            </Link>
            <Link href={`${LUMEN_BASE}/consult`} className="btn btn-ghost">
              학부 상담 연결
            </Link>
          </div>
        </div>
      </section>

      {/* 4. 결과 */}
      <section className="sec res" id="res">
        <div className="wrap">
          <SectionHead
            k="Results"
            title={
              <>
                결과로 말합니다.
                <br />
                다음 이름은 당신입니다.
              </>
            }
          />
          <div className="stats rv-in">
            {STATS.map(([n, unit, label]) => (
              <div key={label}>
                <b>
                  {n}
                  <small>{unit}</small>
                </b>
                <span>{label}</span>
              </div>
            ))}
          </div>
          <ReviewCarousel />
          <p className="fine">
            데모용 가상 수치와 후기입니다. <Link href={`${LUMEN_BASE}/news#reviews`} style={{ color: 'var(--gold-2)' }}>후기 전체 보기 →</Link>
          </p>
        </div>
      </section>

      {/* 5. 루멘 TV */}
      <section className="sec" id="tv">
        <div className="wrap tv-grid">
          <div className="tv-side rv-in">
            <p style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--gold)' }}>Lumen TV</p>
            <h2 style={{ marginTop: 14 }}>
              입시 정보는
              <br />
              영상으로 먼저.
            </h2>
            <p>고교 선택, 내신 범위, 수능 변화까지. 매주 한 편씩 올립니다.</p>
            <ul className="socials">
              {['유튜브 루멘 TV', '내신 자료실', '루멘 블로그', '인스타그램'].map((s) => (
                <li key={s}>
                  <a href="#tv">
                    {s} <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="vids">
            {VIDEOS.map((v) => (
              <a href="#tv" className="vid rv-in" key={v.ep}>
                <div className="th">
                  <span className="ep">{v.ep}</span>
                  <span className="big">
                    {v.big[0]}
                    <br />
                    <em>{v.big[1]}</em>
                    {v.big[2]}
                  </span>
                  <span className="play" aria-hidden="true">
                    ▶
                  </span>
                  <span className="dur">{v.dur}</span>
                </div>
                <h3>{v.title}</h3>
                <p className="m">{v.meta}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 6. 진단 테스트 + 설명회·소식 */}
      <section className="sec" id="dx" style={{ paddingTop: 0 }}>
        <div className="wrap dx">
          <div className="dx-card rv-in">
            <span className="deco-wrap" aria-hidden="true" style={{ position: 'absolute', right: -60, top: -60, width: 280, opacity: 0.5, zIndex: -1 }}>
              <Mark size={280} thin />
            </span>
            <span className="lab">LUMEN 진단 테스트</span>
            <h3>
              지금 실력으로
              <br />
              어느 단계에서 시작할까.
            </h3>
            <p>독해, 어휘, 문법, 서술형 네 영역을 40분 동안 봅니다. 결과지는 영역별 점수와 추천 반을 함께 드립니다.</p>
            <ol className="dx-steps">
              <li>
                <b>40</b>
                <span>분 테스트</span>
              </li>
              <li>
                <b>4</b>
                <span>개 영역 분석</span>
              </li>
              <li>
                <b>20</b>
                <span>분 결과 상담</span>
              </li>
            </ol>
            <Link href={`${LUMEN_BASE}/consult#form`} className="btn btn-gold">
              테스트 예약하기
            </Link>
          </div>
          <div className="ev-box rv-in">
            <h3>
              12월 설명회 <Link href={`${LUMEN_BASE}/news#events`}>전체 일정</Link>
            </h3>
            {EVENTS.map((e) => (
              <div className="ev" key={e.day}>
                <div className="d">
                  <b className="num">{e.day}</b>
                  <small>{e.dow}</small>
                </div>
                <div>
                  <p>{e.title}</p>
                  <span>{e.where}</span>
                </div>
                <span className={`st${e.status === '마감 임박' ? ' hot' : ''}`}>{e.status}</span>
              </div>
            ))}
            <h3 style={{ marginTop: 28 }}>
              학원 소식 <Link href={`${LUMEN_BASE}/news#notice`}>더 보기</Link>
            </h3>
            <ul className="news-l">
              {NEWS.slice(0, 3).map((n) => (
                <li key={n.title}>
                  <Link href={`${LUMEN_BASE}/news#notice`}>
                    <span className="c">{n.cat}</span>
                    <span>{n.title}</span>
                    <time dateTime={n.date}>{formatShortDate(n.date)}</time>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 7. 상담 */}
      <section className="sec cs" id="cs">
        <div className="wrap">
          <SectionHead
            k="Consulting"
            title={
              <>
                지금, 대치동 상위권의 선택을
                <br />
                루멘과 시작하세요.
              </>
            }
          />
          <Branches />
          <div className="cta-band rv-in">
            <p>
              온라인으로 상담을 예약하세요.
              <span>남겨 주시면 담당 학부 실장이 하루 안에 연락드립니다.</span>
            </p>
            <Link href={`${LUMEN_BASE}/consult#form`} className="btn btn-gold">
              상담 예약하기 <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <div className="outro" aria-hidden="true">
        <div className="marq">
          {['Read.', 'Think.', 'Score.', 'Lumen.', 'Read.', 'Think.', 'Score.', 'Lumen.'].map((w, i) => (
            <span key={i}>{w}</span>
          ))}
        </div>
      </div>
    </>
  )
}
