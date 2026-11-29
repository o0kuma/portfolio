import { ACADEMY, FEATURES_LEAD, GREETING, TEACHERS } from '@/lib/hamyoungwon/data'
import { BigStats, CallBox, External, Features, LeftHead, PageHead, TeacherGrid } from '../_components/parts'

export const metadata = { title: '학원 소개' }

const TABS = [
  { key: 'greeting', label: '인사말 · 특징', href: '#greeting' },
  { key: 'teachers', label: '전문 강사진', href: '#teachers' },
  { key: 'location', label: '오시는 길', href: '#location' },
]

export default function AboutPage() {
  return (
    <>
      <PageHead crumb="학원 소개" title="학원 소개" desc={`${ACADEMY.founded}년 대치동에서 개원한 영어 입시 전문 학원입니다.`} word="About" tabs={TABS} />

      <section className="sec-sm" id="greeting">
        <div className="wrap greet">
          <blockquote className="rv-in">
            믿을 수 있는
            <br />
            <em>영어 교육</em>의 시작
          </blockquote>
          <div className="letter rv-in">
            <p>{GREETING.body}</p>
            <p>{FEATURES_LEAD}</p>
            <div className="sign">
              <span>{ACADEMY.name}</span>
              <b>Since {ACADEMY.founded}</b>
            </div>
          </div>
        </div>
      </section>

      <section className="sec-sm sec-line curr">
        <div className="wrap">
          <LeftHead k="Features" title="함영원영어학원의 특징" />
          <div className="why2">
            <BigStats />
            <Features />
          </div>
        </div>
      </section>

      <section className="sec-sm sec-line" id="teachers">
        <div className="wrap">
          <LeftHead k="Teachers" title="전문 강사진" lead="풍부한 경험과 전문성을 갖춘 강사진이 학생들의 영어 실력 향상을 위해 최선을 다합니다." />
          <TeacherGrid teachers={TEACHERS} />
        </div>
      </section>

      <section className="sec-sm sec-line" id="location">
        <div className="wrap">
          <LeftHead k="Location" title="오시는 길" lead={`${ACADEMY.addressNote}에 있습니다.`} />
          <div className="loc">
            <a className="map rv-in" href={ACADEMY.mapUrl} target="_blank" rel="noopener" aria-label="네이버 지도에서 위치 보기">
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
                <path d="M0 175 L400 160" stroke="rgba(226,232,244,.24)" strokeWidth="16" />
                <path d="M210 0 L200 300" stroke="rgba(226,232,244,.14)" strokeWidth="10" />
              </svg>
              <span className="stn" style={{ left: '48%', top: '64%' }}>
                대치역 1번 출구
              </span>
              <span className="pin" style={{ left: '56%', top: '52%' }}>
                <b>{ACADEMY.name}</b>
                <i />
              </span>
              <span className="stn" style={{ right: 12, bottom: 12, left: 'auto' }}>
                네이버 지도에서 보기 ↗
              </span>
            </a>
            <CallBox />
          </div>
          <p className="fine" style={{ marginTop: 16 }}>
            약도는 위치를 알아보기 쉽게 단순화한 그림입니다. 정확한 길 안내는 네이버 지도를 이용해 주세요. <External />
          </p>
        </div>
      </section>
    </>
  )
}
