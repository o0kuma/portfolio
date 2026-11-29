/**
 * Content for the 함영원입시전문학원 renewal preview (/work/hamyoungwon).
 * Everything here comes from the academy's current site (hamyoungwon.com):
 * text, teachers, notices, seminar list and the public timetable. Nothing is
 * invented; items the current site doesn't have are simply not shown.
 */
import teachersJson from './teachers.json'
import noticesJson from './notices.json'

export const BASE = '/work/hamyoungwon'
export const OFFICIAL_URL = 'https://hamyoungwon.com'

export const ACADEMY = {
  name: '함영원입시전문학원',
  short: '함영원',
  phone: '02-501-1711',
  tel: 'tel:025011711',
  address: '서울 강남구 대치동 남부순환로 2937',
  addressNote: '대치역 1번 출구 앞',
  mapUrl: 'https://naver.me/5OQw5aYG',
  hours: [
    ['월 – 금', '11:00 – 22:40'],
    ['토 · 일', '09:00 – 22:00'],
  ] as [string, string][],
  ceo: '김세희',
  bizNo: '763-86-00629',
  regNo: '제13667호',
  founded: 2004,
  levelTestUrl: 'https://docs.google.com/forms/d/1rXNzRo3k-czMBkQOzf74APxDDYwHByknWa-hVw71SjE',
  mathUrl: 'https://math.hamyoungwon.com/',
  kakaoUrl: 'https://pf.kakao.com/_vVdJb',
  channels: [
    { name: '유튜브', desc: '@함영원영어학원', url: 'https://www.youtube.com/@%ED%95%A8%EC%98%81%EC%9B%90%EC%98%81%EC%96%B4%ED%95%99%EC%9B%90' },
    { name: '네이버 블로그', desc: 'blog.naver.com/hamywacd', url: 'https://blog.naver.com/hamywacd' },
    { name: '인스타그램', desc: '@hahm0one_official', url: 'https://www.instagram.com/hahm0one_official' },
    { name: '카카오톡 채널', desc: '함영원 채널 상담', url: 'https://pf.kakao.com/_vVdJb' },
  ],
}

export type DivisionKey = 'ele' | 'mid' | 'high' | 'hafs'

export interface Division {
  key: DivisionKey
  name: string
  en: string
  /** Shown only where the current site states it. */
  target?: string
}

export const DIVISIONS: Division[] = [
  { key: 'ele', name: '초등부', en: 'Elementary', target: '초등 5, 6학년' },
  { key: 'mid', name: '중등부', en: 'Middle School' },
  { key: 'high', name: '고등부', en: 'High School' },
  { key: 'hafs', name: '외대부고 입시반', en: 'HAFS Prep' },
]

export function getDivision(key: string | undefined | null): Division {
  return DIVISIONS.find((d) => d.key === key) ?? DIVISIONS[1]
}

export const GREETING = {
  title: '믿을 수 있는 영어 교육의 시작',
  body: '2004년 개원 이래 함께해 주신 학부모님과 학생 여러분께 깊이 감사드립니다. 앞으로도 정성과 노력으로 보답하겠습니다.',
}

export const FEATURES_LEAD = '학생 중심의 교육 철학을 바탕으로 최고의 영어 교육 서비스를 제공합니다.'

export const FEATURES: [string, string][] = [
  ['경험 풍부한 강사진', '대한민국 최고의 전문 강사진이 학생 개개인의 수준에 맞춘 맞춤형 교육을 제공합니다.'],
  ['개인별 맞춤 프로그램', '학생의 현재 실력과 목표를 정확히 파악하여 개인별 학습 계획을 수립하고 체계적으로 관리합니다.'],
  ['높은 성취율', '체계적인 커리큘럼과 지속적인 학습 관리를 통해 학생들이 목표 성적을 달성하고 있습니다.'],
]

/** [number, unit, label] — the three figures on the current home page. */
export const STATS: [string, string, string][] = [
  ['22', '년', '간의 경험'],
  ['30', '명', '전문 강사진'],
  ['10', '년+', '평균 강사 경력'],
]

export interface Teacher {
  name: string
  slug: string
  edu: string[]
  career: string[]
}

export const TEACHERS: Teacher[] = teachersJson as Teacher[]

export type NoticeTag = '중요' | '마감' | null
export interface Notice {
  title: string
  date: string
  tag: NoticeTag
}

export const NOTICES: Notice[] = noticesJson.all as Notice[]
export const DIVISION_NOTICES = noticesJson.div as Record<DivisionKey, Notice[]>

export interface Seminar {
  title: string
  date: string
  dow: string
  divisions: DivisionKey[]
}

/**
 * 입시설명회 list. Times are left out on purpose: the current site shows
 * several of them as 4–5 AM, which looks like a time-zone bug there.
 */
export const SEMINARS: Seminar[] = [
  { title: '<예비중2> 용인외대부고 입시대비반 개강 설명회', date: '2026-12-02', dow: '수', divisions: ['mid', 'hafs'] },
  { title: '초등문법특강 설명회 (12/5 예약창 오픈)', date: '2026-12-05', dow: '토', divisions: ['ele'] },
  { title: '<예비중3> 외대부고 2차 설명회 및 입학시험', date: '2026-12-19', dow: '토', divisions: ['mid', 'hafs'] },
  { title: '<예비중3> 외고 입시대비반 1월 개강 설명회', date: '2026-11-28', dow: '토', divisions: ['mid'] },
  { title: '중등문법특강 설명회 (12/12 예약창 오픈)', date: '2026-11-28', dow: '토', divisions: ['mid'] },
  { title: '<예비중3> 용인외대부고 입시대비반 개강 설명회', date: '2026-11-21', dow: '토', divisions: ['mid', 'hafs'] },
  { title: '예비고1 중동고 입학 설명회 (정영아 강사 & 김승민 소장)', date: '2026-11-07', dow: '토', divisions: ['mid'] },
]

/** Seminars on or after `today` are open; the rest are closed. Sorted: open first by date, then closed newest first. */
export function splitSeminars(today: string) {
  const open = SEMINARS.filter((s) => s.date >= today).sort((a, b) => a.date.localeCompare(b.date))
  const closed = SEMINARS.filter((s) => s.date < today).sort((a, b) => b.date.localeCompare(a.date))
  return { open, closed }
}

export const NAV: { label: string; href: string; sub: [string, string][] }[] = [
  {
    label: '학원 소개',
    href: `${BASE}/about`,
    sub: [
      ['인사말 · 특징', `${BASE}/about#greeting`],
      ['전문 강사진', `${BASE}/about#teachers`],
      ['오시는 길', `${BASE}/about#location`],
    ],
  },
  ...DIVISIONS.map((d) => ({
    label: d.name,
    href: `${BASE}/courses?d=${d.key}`,
    sub: [
      ['강의 시간표', `${BASE}/courses?d=${d.key}`],
      ['담당 강사', `${BASE}/courses?d=${d.key}#teachers`],
      ['공지 · 설명회', `${BASE}/courses?d=${d.key}#notice`],
    ] as [string, string][],
  })),
  {
    label: '공지 · 설명회',
    href: `${BASE}/news`,
    sub: [
      ['입시설명회', `${BASE}/news#seminars`],
      ['공지사항', `${BASE}/news#notice`],
    ],
  },
]

export const DAY_NAMES = ['일', '월', '화', '수', '목', '금', '토']

export function shortDate(iso: string): string {
  const [, m, d] = iso.split('-')
  return `${m}.${d}`
}

/** Today in Korea as YYYY-MM-DD. */
export function todayKST(): string {
  return new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10)
}
