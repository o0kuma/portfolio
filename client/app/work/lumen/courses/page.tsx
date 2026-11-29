import Link from 'next/link'
import { DIVISIONS, LUMEN_BASE, getDivision } from '@/lib/lumen/data'
import { Arrow, LeftHead, PageHead, Timeline, WeekTable } from '../_components/parts'

export const metadata = { title: '학부별 과정' }

export default async function CoursesPage({ searchParams }: { searchParams: Promise<{ d?: string }> }) {
  const { d } = await searchParams
  const division = getDivision(d)
  const tabs = DIVISIONS.map((x) => ({ key: x.key, label: x.name, href: `${LUMEN_BASE}/courses?d=${x.key}` }))

  return (
    <>
      <PageHead
        crumb="학부별 과정"
        title={`${division.name} 과정`}
        desc="학부를 고르면 과정, 주간 시간표, 반 편성 기준이 함께 바뀝니다."
        word={division.en.split(' ')[0]}
        tabs={tabs}
        active={division.key}
      />

      <section className="sec-sm">
        <div className="wrap dv-intro">
          <div className="rv-in">
            <p style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--gold)' }}>
              {division.name} · {division.target}
            </p>
            <h2 style={{ marginTop: 12 }}>{division.headline}</h2>
            <p>{division.intro}</p>
          </div>
          <dl className="facts rv-in">
            {division.facts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="sec-sm sec-line curr" id="week">
        <div className="wrap">
          <LeftHead k="Roadmap" title="단계별 과정과 주간 시간표" lead="같은 학년이라도 레벨 테스트 결과에 따라 시작 단계가 달라집니다." />
          <div className="curr-grid">
            <Timeline steps={division.steps} />
            <WeekTable division={division} />
          </div>
        </div>
      </section>

      <section className="sec-sm sec-line" id="levels">
        <div className="wrap split">
          <div className="rv-in">
            <LeftHead k="Levels" title="반 편성 기준" lead="매월 첫 주 테스트 결과로 반을 정하고, 필요하면 옮깁니다." />
            <div className="lvt-wrap">
              <table className="lvt">
                <caption className="sr">{division.name} 반 편성 기준</caption>
                <thead>
                  <tr>
                    <th scope="col">반</th>
                    <th scope="col">기준</th>
                    <th scope="col">교재</th>
                  </tr>
                </thead>
                <tbody>
                  {division.levels.map((l) => (
                    <tr key={l.name}>
                      <td>{l.name}</td>
                      <td>{l.rule}</td>
                      <td>{l.book}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="rv-in">
            <LeftHead k="FAQ" title={`${division.name} 자주 묻는 질문`} />
            <div className="faq">
              {division.faq.map(([q, a]) => (
                <details key={q}>
                  <summary>
                    <span>{q}</span>
                  </summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
        <div className="wrap">
          <div className="cta-band rv-in">
            <p>
              {division.name} 상담 {division.phone}
              <span>
                {division.campus} · 레벨 테스트 40분, 결과 상담 20분
              </span>
            </p>
            <Link href={`${LUMEN_BASE}/consult?d=${division.key}#form`} className="btn btn-gold">
              {division.name} 상담 예약 <Arrow />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
