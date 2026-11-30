import { NOTICES, OFFICIAL_URL, splitSeminars, todayKST } from '@/lib/hamyoungwon/data'
import { External, LeftHead, NoticeList, PageHead, SeminarList } from '../_components/parts'
import { SubscribeButton } from '../_components/interactive'

export const metadata = { title: '공지 · 설명회' }
export const revalidate = 3600

const TABS = [
  { key: 'seminars', label: '입시설명회', href: '#seminars' },
  { key: 'notice', label: '공지사항', href: '#notice' },
]

export default function NewsPage() {
  const { open, closed } = splitSeminars(todayKST())
  return (
    <>
      <PageHead crumb="공지 · 설명회" title="공지 · 설명회" desc="입시설명회 일정과 학원 공지를 한곳에 모았습니다." word="News" tabs={TABS} />

      <section className="sec-sm curr" id="seminars">
        <div className="wrap">
          <LeftHead k="Seminar" title="입시설명회" lead={`신청 받는 중 ${open.length}건 · 지난 설명회 ${closed.length}건`} />
          <div style={{ margin: '-16px 0 20px' }}>
            <SubscribeButton />
          </div>
          <SeminarList open={open} closed={closed} />
        </div>
      </section>

      <section className="sec-sm sec-line" id="notice">
        <div className="wrap">
          <LeftHead k="Notice" title="공지사항" lead="제목을 누르면 현재 공식 사이트의 공지 게시판이 열립니다." />
          <div className="rv-in">
            <NoticeList notices={NOTICES} />
          </div>
          <p className="fine" style={{ marginTop: 16 }}>
            최근 공지 {NOTICES.length}건입니다. 이전 공지는{' '}
            <a href={`${OFFICIAL_URL}/all/notices`} target="_blank" rel="noopener" style={{ color: 'var(--gold-2)' }}>
              공식 게시판 <External />
            </a>
            에서 볼 수 있습니다.
          </p>
        </div>
      </section>
    </>
  )
}
