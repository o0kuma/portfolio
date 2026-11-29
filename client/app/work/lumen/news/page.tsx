import Link from 'next/link'
import { EVENTS, LUMEN_BASE, STATS } from '@/lib/lumen/data'
import { Arrow, LeftHead, PageHead } from '../_components/parts'
import { NewsBoard, ReviewGrid } from '../_components/interactive'

export const metadata = { title: '합격·소식' }

const TABS = [
  { key: 'reviews', label: '합격 후기', href: '#reviews' },
  { key: 'notice', label: '학원 소식', href: '#notice' },
  { key: 'events', label: '설명회 일정', href: '#events' },
]

export default function NewsPage() {
  return (
    <>
      <PageHead crumb="합격·소식" title="합격·소식" desc="먼저 다닌 학생들의 결과와 학원의 새 소식, 설명회 일정을 모았습니다." word="News" tabs={TABS} />

      <section className="sec-sm res" id="reviews">
        <div className="wrap">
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
          <LeftHead k="Voices" title="합격 후기" lead="학부를 고르면 해당 학부 학생의 후기만 보입니다." />
          <ReviewGrid />
          <p className="fine">데모용 가상 수치와 후기입니다.</p>
        </div>
      </section>

      <section className="sec-sm sec-line">
        <div className="wrap split wide-first">
          <div id="notice" className="rv-in">
            <LeftHead k="Notice" title="학원 소식" />
            <NewsBoard />
          </div>
          <div id="events" className="rv-in">
            <LeftHead k="Seminar" title="12월 설명회" />
            <div className="ev-box">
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
              <Link href={`${LUMEN_BASE}/consult#form`} className="btn btn-gold" style={{ width: '100%', marginTop: 20 }}>
                설명회 자리 예약 <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
