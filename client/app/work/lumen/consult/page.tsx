import { CONSULT_FAQ, DIVISIONS, type DivisionKey } from '@/lib/lumen/data'
import { Branches, LeftHead, PageHead } from '../_components/parts'
import { ConsultForm } from '../_components/interactive'

export const metadata = { title: '상담 신청' }

const STEPS: [string, string][] = [
  ['신청서 작성', '학부와 연락처를 남깁니다.'],
  ['일정 확인 전화', '담당 실장이 하루 안에 연락드립니다.'],
  ['진단 테스트 40분', '독해, 어휘, 문법, 서술형을 봅니다.'],
  ['결과 상담 20분', '영역별 결과와 추천 반을 안내합니다.'],
]

export default async function ConsultPage({ searchParams }: { searchParams: Promise<{ d?: string }> }) {
  const { d } = await searchParams
  const initial: DivisionKey = DIVISIONS.some((x) => x.key === d) ? (d as DivisionKey) : 'high'

  return (
    <>
      <PageHead crumb="상담 신청" title="상담 신청" desc="레벨 테스트와 결과 상담은 무료입니다. 학부별 전화, 카카오톡, 온라인 예약 중 편한 방법을 고르세요." word="Contact" />

      <section className="sec-sm cs">
        <div className="wrap">
          <LeftHead k="Call" title="학부별 상담 창구" />
          <Branches />
        </div>
      </section>

      <section className="sec-sm sec-line">
        <div className="wrap form-wrap" style={{ marginTop: 0 }}>
          <div className="rv-in">
            <h3>
              온라인으로 상담을
              <br />
              예약하세요.
            </h3>
            <p className="desc">남겨 주시면 담당 학부 실장이 하루 안에 연락드립니다.</p>
            <ol className="steps4">
              {STEPS.map(([b, s]) => (
                <li key={b}>
                  <b>{b}</b>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          </div>
          <ConsultForm key={initial} initial={initial} />
        </div>
      </section>

      <section className="sec-sm sec-line">
        <div className="wrap split">
          <LeftHead k="FAQ" title="상담 전에 많이 묻는 것" />
          <div className="faq rv-in">
            {CONSULT_FAQ.map(([q, a]) => (
              <details key={q}>
                <summary>
                  <span>{q}</span>
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
