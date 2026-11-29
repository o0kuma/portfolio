import { ACADEMY, DIVISIONS, type DivisionKey } from '@/lib/hamyoungwon/data'
import { CallBox, Channels, External, LeftHead, PageHead } from '../_components/parts'
import { ConsultForm } from '../_components/interactive'

export const metadata = { title: '상담 신청' }

export default async function ConsultPage({ searchParams }: { searchParams: Promise<{ d?: string }> }) {
  const { d } = await searchParams
  const initial: DivisionKey = DIVISIONS.some((x) => x.key === d) ? (d as DivisionKey) : 'mid'

  return (
    <>
      <PageHead crumb="상담 신청" title="상담 신청" desc="전화, 카카오톡, 레벨 테스트 신청서 중 편한 방법으로 문의하세요." word="Contact" />

      <section className="sec-sm cs">
        <div className="wrap contact">
          <CallBox />
          <Channels />
        </div>
      </section>

      <section className="sec-sm sec-line">
        <div className="wrap form-wrap" style={{ marginTop: 0 }}>
          <div className="rv-in">
            <h3>
              온라인 상담 신청
              <br />
              (리뉴얼 제안)
            </h3>
            <p className="desc">
              지금은 레벨 테스트를 구글 설문으로 받고 있습니다. 리뉴얼에서는 학부와 학년을 고르는 상담 신청서를 사이트 안에 두는 것을 제안합니다. 이 시안의 신청서는
              실제로 접수되지 않습니다.
            </p>
            <a href={ACADEMY.levelTestUrl} target="_blank" rel="noopener" className="btn btn-ghost" style={{ marginTop: 24 }}>
              현재 레벨 테스트 신청서 열기 <External />
            </a>
          </div>
          <ConsultForm key={initial} initial={initial} />
        </div>
      </section>
    </>
  )
}
