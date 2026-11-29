import { CAMPUSES, HISTORY, TEACHERS } from '@/lib/lumen/data'
import { LeftHead, PageHead, Pillars, Venn } from '../_components/parts'

export const metadata = { title: '학원 소개' }

const TABS = [
  { key: 'greeting', label: '인사말', href: '#greeting' },
  { key: 'philosophy', label: '교육 철학', href: '#philosophy' },
  { key: 'history', label: '연혁과 강사진', href: '#history' },
  { key: 'location', label: '오시는 길', href: '#location' },
]

export default function AboutPage() {
  return (
    <>
      <PageHead crumb="학원 소개" title="학원 소개" desc="2014년 대치동 본관에서 시작해, 같은 커리큘럼으로 열한 해째 수업하고 있습니다." word="About" tabs={TABS} />

      <section className="sec-sm" id="greeting">
        <div className="wrap greet">
          <blockquote className="rv-in">
            “빨리 읽는 아이보다
            <br />
            <em>끝까지 읽는 아이</em>가
            <br />
            결국 이깁니다.”
          </blockquote>
          <div className="letter rv-in">
            <p>
              입시 영어는 결국 긴 글을 정확히 읽는 힘에서 갈립니다. 유형별 요령은 시험이 바뀌면 쓸모가 없어지지만, 문장을 끝까지 붙잡는 습관은
              초등에서 고3까지 그대로 이어집니다.
            </p>
            <p>
              루멘은 한 반에 8명을 넘기지 않습니다. 모든 학생의 답안을 수업 안에서 확인하고, 학교 시험은 학교별로 따로 준비합니다. 수업 밖 질문에는
              48시간 안에 답합니다. 작은 약속이지만 열한 해 동안 지켜 왔습니다.
            </p>
            <p>상담에서 먼저 학생의 지금을 정확히 보겠습니다. 그다음에 어디까지 갈 수 있는지 함께 정하겠습니다.</p>
            <div className="sign">
              <span>루멘 입시영어 원장</span>
              <b>Kim ○○</b>
            </div>
          </div>
        </div>
      </section>

      <section className="sec-sm sec-line curr" id="philosophy">
        <div className="wrap">
          <LeftHead k="Philosophy" title="두 시험을 한 줄로 잇습니다." lead="수능 독해와 학교 내신은 따로 준비하면 둘 다 놓칩니다. 같은 독해력 위에 학교별 전략을 얹습니다." />
          <div className="why">
            <Venn />
            <Pillars />
          </div>
        </div>
      </section>

      <section className="sec-sm sec-line" id="history">
        <div className="wrap">
          <LeftHead k="History" title="열한 해의 기록" />
          <ol className="hist rv-in">
            {HISTORY.map(([year, items]) => (
              <li key={year}>
                <span className="y">{year}</span>
                <ul>
                  {items.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <div className="teach rv-in">
            {TEACHERS.map((t) => (
              <article className="tc" key={t.name}>
                <span className="mono" aria-hidden="true">
                  {t.initial}
                </span>
                <h3>{t.name}</h3>
                <p className="role">{t.role}</p>
                <ul>
                  {t.lines.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec-sm sec-line" id="location">
        <div className="wrap">
          <LeftHead k="Location" title="오시는 길" lead="본관과 2관은 걸어서 4분 거리입니다." />
          <div className="loc">
            <div className="map rv-in" role="img" aria-label="본관과 2관 위치를 표시한 약도">
              <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <rect width="400" height="300" fill="#0E1729" />
                <g stroke="rgba(226,232,244,.08)" strokeWidth="1">
                  {Array.from({ length: 14 }, (_, i) => (
                    <path key={`v${i}`} d={`M${i * 30} 0V300`} />
                  ))}
                  {Array.from({ length: 11 }, (_, i) => (
                    <path key={`h${i}`} d={`M0 ${i * 30}H400`} />
                  ))}
                </g>
                <path d="M0 190 L400 150" stroke="rgba(226,232,244,.22)" strokeWidth="14" />
                <path d="M150 0 L190 300" stroke="rgba(226,232,244,.16)" strokeWidth="10" />
                <path d="M0 80 C 120 90, 260 60, 400 70" stroke="rgba(226,232,244,.1)" strokeWidth="6" fill="none" />
                <path d="M300 0 L280 300" stroke="rgba(226,232,244,.1)" strokeWidth="6" />
                <path d="M128 176 L228 166" stroke="#D6B06A" strokeWidth="2" strokeDasharray="4 5" />
              </svg>
              <span className="stn" style={{ left: '58%', top: '62%' }}>
                ○○역
              </span>
              <span className="pin" style={{ left: '32%', top: '56%' }}>
                <b>본관</b>
                <i />
              </span>
              <span className="pin" style={{ left: '57%', top: '50%' }}>
                <b>2관</b>
                <i />
              </span>
            </div>
            <div className="campus rv-in">
              {CAMPUSES.map((c) => (
                <div key={c.name}>
                  <h3>
                    {c.name} <span>{c.divisions}</span>
                  </h3>
                  <dl>
                    <dt>주소</dt>
                    <dd>{c.addr}</dd>
                    <dt>전화</dt>
                    <dd>{c.phone}</dd>
                    <dt>교통</dt>
                    <dd>{c.transit}</dd>
                  </dl>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
