import Link from 'next/link'
import { BASE, DIVISIONS, DIVISION_NOTICES, SEMINARS, TEACHERS, getDivision, todayKST } from '@/lib/hamyoungwon/data'
import { TIMETABLE, teachersOf } from '@/lib/hamyoungwon/timetable'
import { Arrow, LeftHead, NoticeList, PageHead, SeminarList, TeacherGrid } from '../_components/parts'
import { TimetableView } from '../_components/interactive'

export const metadata = { title: '강의 시간표' }

export default async function CoursesPage({ searchParams }: { searchParams: Promise<{ d?: string }> }) {
  const { d } = await searchParams
  const division = getDivision(d)
  const tabs = DIVISIONS.map((x) => ({ key: x.key, label: x.name, href: `${BASE}/courses?d=${x.key}` }))
  const terms = TIMETABLE[division.key] ?? []
  const names = teachersOf(division.key)
  const teachers = TEACHERS.filter((t) => names.includes(t.name))
  const today = todayKST()
  const seminars = SEMINARS.filter((s) => s.divisions.includes(division.key))
  const open = seminars.filter((s) => s.date >= today).sort((a, b) => a.date.localeCompare(b.date))
  const closed = seminars.filter((s) => s.date < today).sort((a, b) => b.date.localeCompare(a.date))
  const classCount = terms.reduce((n, t) => n + t.grades.reduce((m, g) => m + g.rows.length, 0), 0)

  return (
    <>
      <PageHead
        crumb="강의 시간표"
        title={division.name}
        desc={`${division.target ? `${division.target} · ` : ''}학기와 학년을 고르면 반, 담당 강사, 요일과 시간이 보입니다.`}
        word={division.en.split(' ')[0]}
        tabs={tabs}
        active={division.key}
      />

      <section className="sec-sm curr" id="week">
        <div className="wrap">
          <LeftHead
            k="Timetable"
            title={`${division.name} 강의 시간표`}
            lead={`${terms.map((t) => t.name).join(' · ')} · 전체 ${classCount}개 반`}
          />
          <div className="rv-in">
            <TimetableView key={division.key} terms={terms} />
          </div>
        </div>
      </section>

      <section className="sec-sm sec-line" id="teachers">
        <div className="wrap">
          <LeftHead k="Teachers" title={`${division.name} 담당 강사`} lead={`${division.name} 시간표에 수업이 있는 강사 ${teachers.length}명입니다.`} />
          <TeacherGrid teachers={teachers} />
        </div>
      </section>

      <section className="sec-sm sec-line" id="notice">
        <div className="wrap split wide-first">
          <div className="rv-in">
            <LeftHead k="Notice" title={`${division.name} 공지사항`} />
            <NoticeList notices={DIVISION_NOTICES[division.key] ?? []} />
          </div>
          <div className="rv-in">
            <LeftHead k="Seminar" title="관련 입시설명회" />
            {seminars.length ? <SeminarList open={open} closed={closed} /> : <p className="ttv-empty">예정된 설명회가 없습니다.</p>}
          </div>
        </div>
        <div className="wrap">
          <div className="cta-band rv-in">
            <p>
              {division.name} 상담 문의
              <span>시간표를 확인하시고 편하게 문의 바랍니다.</span>
            </p>
            <Link href={`${BASE}/consult?d=${division.key}#form`} className="btn btn-gold">
              상담 신청 <Arrow />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
