/**
 * Content for the 루멘 입시영어 demo site (/work/lumen).
 * The academy is fictional: every name, number, review and phone number here
 * is a placeholder written for the portfolio demo.
 */

export const LUMEN_BASE = '/work/lumen'

export type DivisionKey = 'ele' | 'mid' | 'high' | 'intl'

/** [label, grade, title, body, chips] */
export type Step = [string, string, string, string, string[]]
/** time → six cells (월–토); 'a:', 'b:', 'c:' prefix picks the colour, '' = empty */
export type Week = Record<string, string[]>

export interface Level {
  name: string
  rule: string
  book: string
}

export interface Division {
  key: DivisionKey
  name: string
  en: string
  campus: string
  phone: string
  target: string
  headline: string
  intro: string
  facts: [string, string][]
  steps: Step[]
  week: Week
  foot: string[]
  levels: Level[]
  faq: [string, string][]
}

export const DIVISIONS: Division[] = [
  {
    key: 'ele',
    name: '초등부',
    en: 'Elementary',
    campus: '본관',
    phone: '02-000-0001',
    target: '초3 – 초6',
    headline: '원서를 끝까지 읽는 아이가\n중등 내신도 끝까지 갑니다.',
    intro: '소리 내어 읽기에서 시작해 챕터북 정독, 문법 첫걸음까지. 중학교에 들어가기 전에 긴 글을 끝까지 읽는 힘을 만듭니다.',
    facts: [
      ['정원', '반당 8명'],
      ['수업', '주 2–3회 · 90–150분'],
      ['평가', '매월 첫 주 레벨 테스트'],
      ['상담', '학기당 2회'],
    ],
    steps: [
      ['Step 1', '초3–4', '소리 내어 읽기', '짧은 원서를 정확히 소리 내어 읽고, 문장 단위로 뜻을 잡습니다.', ['리딩 레벨 1–2', '주 2회 90분', '파닉스 점검']],
      ['Step 2', '초4–5', '원서 정독', '챕터북을 끝까지 읽고 줄거리와 근거를 말로 설명합니다.', ['리딩 레벨 3', '영어 일기 첨삭']],
      ['Step 3', '초5–6', '문법 첫걸음', '읽은 문장에서 규칙을 찾아 문법 용어로 정리합니다.', ['기초 문법 40강', '월말 평가']],
      ['Step 4', '초6', '중등 준비', '중1 교과서 수준 지문과 서술형에 미리 익숙해집니다.', ['중등 어휘 1,200', '중등 연계 테스트']],
    ],
    week: {
      '10:00': ['', '', '', '', '', 'a:주말 리딩'],
      '16:00': ['a:원서 정독', '', 'a:원서 정독', '', '', ''],
      '17:30': ['b:문법', 'c:어휘 테스트', 'b:문법', 'c:영어 일기', 'b:문법', ''],
    },
    foot: ['정원 반당 8명', '테스트 매월 첫 주', '상담 학기당 2회'],
    levels: [
      { name: 'Reader 1', rule: '파닉스 완성, 리딩 레벨 1', book: '얼리 챕터북' },
      { name: 'Reader 2', rule: '리딩 레벨 2–3, 짧은 요약 가능', book: '챕터북 시리즈' },
      { name: 'Grammar 1', rule: '리딩 레벨 3 이상, 문장 구조 이해', book: '기초 문법 40강' },
      { name: 'Bridge', rule: '중1 교과서 지문 독해 가능', book: '중등 연계 독해' },
    ],
    faq: [
      ['영어를 처음 시작하는 초3도 들을 수 있나요?', '파닉스 점검 후 Reader 1에서 시작합니다. 레벨 테스트 결과에 따라 반이 정해집니다.'],
      ['숙제는 얼마나 되나요?', '수업 1회당 30–40분 분량입니다. 원서 읽기 기록과 단어 복습이 중심입니다.'],
      ['중간에 반을 옮길 수 있나요?', '매월 첫 주 테스트 결과로 반 이동을 정합니다.'],
    ],
  },
  {
    key: 'mid',
    name: '중등부',
    en: 'Middle School',
    campus: '본관',
    phone: '02-000-0002',
    target: '중1 – 중3',
    headline: '문법을 체계로 세우고,\n학교 시험은 학교별로 대비합니다.',
    intro: '중등 문법 전 범위를 한 번에 정리하고, 구문 독해로 고등 지문을 준비합니다. 내신반은 학교 단위로 편성합니다.',
    facts: [
      ['정원', '반당 8명'],
      ['수업', '주 3회 · 150분'],
      ['내신', '학교별 반 편성'],
      ['상담', '시험 전후 2회'],
    ],
    steps: [
      ['Step 1', '중1', '문법 체계', '중등 문법 전 범위를 한 번에 정리해 서술형의 기초를 잡습니다.', ['문법 60강', '주간 단어 시험']],
      ['Step 2', '중1–2', '구문 독해', '긴 문장을 끊어 읽는 법을 익혀 고등 지문을 준비합니다.', ['구문 500문장', '오답 노트']],
      ['Step 3', '중2–3', '학교별 내신', '학교별 기출과 교과서 변형으로 시험 4주 전부터 대비합니다.', ['학교별 반 편성', '직전 모의평가']],
      ['Step 4', '중3', '고등 선행', '고1 모의고사와 내신 지문으로 고등 수업 속도에 적응합니다.', ['고1 모의고사', '고입 상담']],
    ],
    week: {
      '13:00': ['', '', '', '', '', 'c:내신 클리닉'],
      '17:00': ['a:문법 체계', '', 'a:문법 체계', '', 'a:문법 체계', ''],
      '19:00': ['', 'b:구문 독해', '', 'b:구문 독해', '', ''],
    },
    foot: ['정원 반당 8명', '내신 학교별 반 편성', '상담 시험 전후 2회'],
    levels: [
      { name: 'Grammar 2', rule: '중등 문법 입문', book: '문법 60강' },
      { name: 'Syntax', rule: '문법 전 범위 1회독 완료', book: '구문 500문장' },
      { name: '내신반', rule: '학교 단위 편성', book: '교과서 · 학교별 부교재' },
      { name: 'Pre-High', rule: '고1 모의고사 2등급 이상', book: '고1 모의고사 · 내신 지문' },
    ],
    faq: [
      ['학교마다 시험 범위가 다른데 어떻게 대비하나요?', '내신반을 학교 단위로 나눕니다. 시험 4주 전부터 학교별 기출과 교과서 변형 문제로 수업합니다.'],
      ['서술형이 약한데 따로 봐 주나요?', '주간 서술형 첨삭이 있고, 오답은 유형별로 정리해 다음 시험 전에 다시 풉니다.'],
      ['고입 상담도 받을 수 있나요?', '중3 학기 중 고입 상담을 1회 진행합니다. 특목·자사고 지원 학생은 일정이 추가됩니다.'],
    ],
  },
  {
    key: 'high',
    name: '고등부',
    en: 'High School',
    campus: '2관',
    phone: '02-000-0003',
    target: '고1 – 고3',
    headline: '내신 1등급과 수능 1등급,\n같은 독해력 위에 세웁니다.',
    intro: '교과서와 부교재는 문장 단위로 분석하고, 수능 지문은 글의 논리 구조로 읽습니다. 학교별 내신반과 수능반을 함께 운영합니다.',
    facts: [
      ['정원', '반당 8명'],
      ['수업', '주 2–3회 · 180분'],
      ['클리닉', '주 1회 개별'],
      ['상담', '시험 전후 2회'],
    ],
    steps: [
      ['Step 1', '고1', '내신 기본기', '교과서와 부교재를 문장 단위로 분석해 서술형까지 대비합니다.', ['학교별 내신반', '주간 서술형 첨삭']],
      ['Step 2', '고1–2', '수능 독해', '유형 암기 대신 글의 논리 구조로 빈칸, 순서, 삽입을 풉니다.', ['모의고사 30회', '유형별 오답 분석']],
      ['Step 3', '고2', '내신 1등급', '학교별 기출 경향을 분석해 변형 문제로 시험 범위를 반복합니다.', ['시험 4주 집중', '개별 클리닉']],
      ['Step 4', '고3', '수능 실전', '시간 배분과 고난도 문항 공략으로 실전 점수를 굳힙니다.', ['실전 모의 40회', 'EBS 연계 정리']],
    ],
    week: {
      '10:00': ['', '', '', '', '', 'b:실전 모의'],
      '18:00': ['a:내신 분석', '', 'a:내신 분석', '', '', ''],
      '20:00': ['', 'b:수능 독해', '', 'b:수능 독해', 'c:클리닉', ''],
    },
    foot: ['정원 반당 8명', '클리닉 주 1회 개별', '상담 시험 전후 2회'],
    levels: [
      { name: '내신반', rule: '학교 단위 편성', book: '교과서 · 부교재 · 학교별 기출' },
      { name: '수능 A', rule: '모의고사 1–2등급', book: '고난도 빈칸 · 순서 · 삽입' },
      { name: '수능 B', rule: '모의고사 3등급 이하', book: '구문 · 유형별 독해' },
      { name: '파이널', rule: '고3 9월 이후', book: '실전 모의 · EBS 연계' },
    ],
    faq: [
      ['내신반과 수능반을 같이 들어야 하나요?', '학기 중에는 내신반, 방학에는 수능반을 권합니다. 고3은 상담 후 정합니다.'],
      ['클리닉은 어떻게 진행되나요?', '주 1회 20분, 담당 강사와 1:1로 오답과 서술형을 봅니다.'],
      ['모의고사 성적표도 관리해 주나요?', '모의고사마다 영역별 분석표를 만들어 학부모와 함께 봅니다.'],
    ],
  },
  {
    key: 'intl',
    name: '국제부',
    en: 'International',
    campus: '2관',
    phone: '02-000-0004',
    target: 'G6 – G12',
    headline: '읽고, 쓰고, 말하는 영어를\n입시 점수로 연결합니다.',
    intro: '국제학교 수업 수준의 논픽션 리딩과 주 1편 에세이 첨삭, TOEFL과 SAT까지. 지원 일정에 맞춰 과정을 조정합니다.',
    facts: [
      ['정원', '반당 6명'],
      ['수업', '주 2–3회 · 150분'],
      ['첨삭', '매주 에세이 1편'],
      ['상담', '학기당 3회'],
    ],
    steps: [
      ['Step 1', 'G6–8', '아카데믹 리딩', '학교 수업 수준의 논픽션을 읽고 요약과 토론으로 정리합니다.', ['논픽션 리딩', '토론 수업']],
      ['Step 2', 'G8–10', '에세이 라이팅', '주제문과 근거를 세우는 구조로 매주 한 편씩 씁니다.', ['주 1편 첨삭', '루브릭 평가']],
      ['Step 3', 'G9–11', 'TOEFL', '네 영역을 나누어 목표 점수까지 영역별로 끌어올립니다.', ['영역별 클래스', '스피킹 피드백']],
      ['Step 4', 'G10–12', 'SAT · 입시', 'SAT 실전과 지원 에세이를 함께 준비합니다.', ['SAT 실전 12회', '에세이 1:1']],
    ],
    week: {
      '14:00': ['', '', '', '', '', 'c:SAT 실전'],
      '17:00': ['a:리딩·토론', '', 'a:리딩·토론', '', '', ''],
      '19:00': ['', 'b:에세이', '', 'b:TOEFL', '', ''],
    },
    foot: ['정원 반당 6명', '첨삭 매주 1편', '상담 학기당 3회'],
    levels: [
      { name: 'Academic 1', rule: 'G6–8, 논픽션 리딩 입문', book: '아카데믹 리더' },
      { name: 'Writing', rule: '5문단 에세이 구성 가능', book: '루브릭 기반 첨삭' },
      { name: 'TOEFL', rule: '목표 점수별 편성', book: '영역별 실전서' },
      { name: 'SAT', rule: 'G10 이상', book: '공식 기출 · 실전 모의' },
    ],
    faq: [
      ['국제학교 재학생만 들을 수 있나요?', '일반 학교 학생도 레벨 테스트 후 수강할 수 있습니다.'],
      ['에세이 첨삭은 누가 하나요?', '국제부 담당 강사가 루브릭에 맞춰 첨삭하고, 수업에서 1:1로 설명합니다.'],
      ['지원 일정이 촉박하면 어떻게 하나요?', '지원 마감에 맞춰 개인 일정을 따로 짭니다. 상담에서 먼저 일정을 확인합니다.'],
    ],
  },
]

export function getDivision(key: string | undefined | null): Division {
  return DIVISIONS.find((d) => d.key === key) ?? DIVISIONS[2]
}

export const STATS: [string, string, string][] = [
  ['94', '%', '고등부 재원생 내신 1·2등급'],
  ['312', '명', '최근 3년 특목·자사고 합격'],
  ['87', '%', '수능 영어 1등급 (고3 재원생)'],
  ['11', '년', '같은 커리큘럼, 같은 자리'],
]

export interface Review {
  result: string
  title: string
  body: string
  who: string
  term: string
  division: DivisionKey
}

export const REVIEWS: Review[] = [
  { result: '서울 ○○고 합격 · 중3', title: '처음 보는 지문도 구조부터 보게 됐어요.', body: '중2 겨울에 시작해 1년 반 동안 다녔습니다. 문법 책인 줄 알았던 수업이 독해를 바꿔 놓았어요.', who: '김○○ 학생', term: '재원 1년 6개월', division: 'mid' },
  { result: '수능 영어 1등급 · 고3', title: '빨리 읽는 법보다 끝까지 붙잡는 법.', body: '문장 하나를 끝까지 분석하는 습관이 결국 시간을 줄여 줬습니다. 실전 모의 40회가 큰 힘이 됐어요.', who: '이○○ 학생', term: '재원 3년', division: 'high' },
  { result: '내신 1등급 · 고2', title: '시험장에서 낯선 문제가 없었습니다.', body: '학교별 기출을 시험 4주 전부터 반복해서, 시험지를 받았을 때 대부분 한 번 본 유형이었어요.', who: '박○○ 학생', term: '재원 2년', division: 'high' },
  { result: 'TOEFL 112 · G11', title: '에세이가 매주 돌아오니 속도가 달라졌어요.', body: '주 1편 첨삭이 빠짐없이 돌아왔고, 루브릭으로 어디가 약한지 분명히 보였습니다.', who: '최○○ 학생', term: '재원 2년', division: 'intl' },
  { result: '중등 내신 100점 · 중2', title: '오답 노트를 같이 봐 주셔서 실수가 줄었어요.', body: '틀린 이유를 유형별로 나눠 정리하니, 같은 실수를 두 번 하지 않게 됐습니다.', who: '정○○ 학생', term: '재원 1년', division: 'mid' },
  { result: '영재고 합격 · 중3', title: '면접 영어까지 준비할 수 있었습니다.', body: '지필과 면접을 함께 준비해야 했는데, 일정에 맞춰 수업을 조정해 주셨어요.', who: '한○○ 학생', term: '재원 2년', division: 'mid' },
  { result: '원서 50권 완독 · 초6', title: '책 한 권을 끝까지 읽는 게 쉬워졌어요.', body: '처음엔 얇은 책도 힘들었는데, 매주 읽은 기록을 선생님과 이야기하다 보니 두꺼운 책도 읽게 됐습니다.', who: '윤○○ 학생', term: '재원 2년', division: 'ele' },
  { result: 'SAT 1520 · G12', title: '시험 일정에 맞춰 계획을 다시 짜 주셨어요.', body: '지원 마감이 가까워졌을 때 실전 모의와 에세이 일정을 함께 조정해 주셔서 둘 다 놓치지 않았습니다.', who: '서○○ 학생', term: '재원 1년 6개월', division: 'intl' },
]

export const VIDEOS: { ep: string; big: [string, string, string]; title: string; meta: string; dur: string }[] = [
  { ep: 'Ep. 42', big: ['특목고 합격생의', '공통점', ' 세 가지'], title: '특목·자사고 합격생들의 예외 없는 공통점', meta: '조회수 2.1만 · 2주 전', dur: '18:24' },
  { ep: 'Ep. 41', big: ['문법책인 줄 알았는데', '독해가 열린다', ''], title: '문법을 알면 독해가 빨라지는 이유', meta: '조회수 1.4만 · 3주 전', dur: '12:07' },
  { ep: 'Ep. 40', big: ['2028 대입,', '고교 선택', '이 먼저다'], title: '일반고와 특목고, 2028 대입 기준으로 고르기', meta: '조회수 3.8만 · 1개월 전', dur: '24:51' },
  { ep: 'Live', big: ['입시 고민', '상담소', ''], title: '학부모 질문에 답하는 라이브 상담소', meta: '조회수 9천 · 1개월 전', dur: '1:02:15' },
]

export const EVENTS: { day: string; dow: string; title: string; where: string; status: '접수 중' | '마감 임박' }[] = [
  { day: '06', dow: '토', title: '초등 고학년 독해 로드맵', where: '오전 10시 · 본관 4층', status: '접수 중' },
  { day: '13', dow: '토', title: '예비 고1 내신 대비반 개강', where: '오전 11시 · 본관 4층', status: '마감 임박' },
  { day: '20', dow: '토', title: '국제학교 전학·입시 상담회', where: '오후 2시 · 2관 3층', status: '접수 중' },
]

export type NewsCategory = '공지' | '입시' | '자료'

export const NEWS: { cat: NewsCategory; title: string; date: string }[] = [
  { cat: '공지', title: '겨울 방학 특강 시간표 안내', date: '2026-11-27' },
  { cat: '입시', title: '2027 고입 일정과 학교별 내신 범위', date: '2026-11-24' },
  { cat: '공지', title: '12월 레벨 테스트 일정 추가 오픈', date: '2026-11-20' },
  { cat: '자료', title: '중등 2학기 기말 대비 어휘 목록', date: '2026-11-15' },
  { cat: '입시', title: '국제부 SAT 12월 시험 응시 안내', date: '2026-11-10' },
  { cat: '자료', title: '고1 11월 모의고사 영역별 분석', date: '2026-11-06' },
  { cat: '공지', title: '본관 엘리베이터 점검 안내 (11.3)', date: '2026-10-30' },
  { cat: '입시', title: '2028 대입 개편, 영어 내신은 어떻게 바뀌나', date: '2026-10-24' },
]

export const PILLARS: [string, string, string][] = [
  ['01', '한 반 8명, 넘기지 않습니다', '모든 학생의 답안을 수업 안에서 확인할 수 있는 인원입니다.'],
  ['02', '학교별로 반을 나눕니다', '중등부와 고등부 내신반은 학교 단위로 편성해 기출 경향을 그대로 따라갑니다.'],
  ['03', '질문은 48시간 안에 답합니다', '수업 밖 질문은 담당 강사가 직접 답하고, 기록은 학부모와 함께 봅니다.'],
]

export const HISTORY: [string, string[]][] = [
  ['2026', ['국제부 SAT 실전반 개설', '누적 재원생 3,000명']],
  ['2023', ['2관 개관, 고등부·국제부 이전', '루멘 TV 유튜브 채널 시작']],
  ['2020', ['중등 학교별 내신반 편성 도입', '온라인 질문 게시판 48시간 답변제']],
  ['2017', ['고등부 개설', '첫 수능 영어 1등급 배출']],
  ['2014', ['대치동 본관 개원, 초등부·중등부 수업 시작']],
]

export const TEACHERS: { initial: string; name: string; role: string; lines: string[] }[] = [
  { initial: 'K', name: '김○○ 원장', role: '고등부 · 수능 독해', lines: ['영어교육 석사', '대치동 입시 영어 18년'] },
  { initial: 'L', name: '이○○ 실장', role: '중등부 · 문법과 내신', lines: ['중등 학교별 내신반 총괄', '문법 60강 교재 집필'] },
  { initial: 'P', name: '박○○ 강사', role: '국제부 · 에세이', lines: ['미국 대학 영문학 전공', '에세이 첨삭 2,000편 이상'] },
  { initial: 'C', name: '최○○ 강사', role: '초등부 · 원서 리딩', lines: ['초등 리딩 프로그램 설계', '원서 독서 기록 지도'] },
]

export const CAMPUSES: { name: string; divisions: string; phone: string; addr: string; transit: string }[] = [
  { name: '본관', divisions: '초등부 · 중등부', phone: '02-000-0001 / 02-000-0002', addr: '서울 강남구 ○○로 00, 3·4층', transit: '지하철 ○○역 4번 출구 도보 5분' },
  { name: '2관', divisions: '고등부 · 국제부', phone: '02-000-0003 / 02-000-0004', addr: '서울 강남구 ○○로 00, 2·3층', transit: '지하철 ○○역 1번 출구 도보 3분' },
]

export const CONSULT_FAQ: [string, string][] = [
  ['레벨 테스트 비용이 있나요?', '테스트와 결과 상담은 무료입니다.'],
  ['테스트는 얼마나 걸리나요?', '독해, 어휘, 문법, 서술형 네 영역을 40분 동안 보고, 결과 상담은 20분입니다.'],
  ['상담만 받고 등록하지 않아도 되나요?', '네. 결과지는 등록 여부와 상관없이 드립니다.'],
  ['학기 중간에도 들어갈 수 있나요?', '자리가 있는 반은 매월 첫 주에 합류할 수 있습니다.'],
]

export const NAV: { label: string; href: string; sub: [string, string][] }[] = [
  {
    label: '학원 소개',
    href: `${LUMEN_BASE}/about`,
    sub: [
      ['인사말', `${LUMEN_BASE}/about#greeting`],
      ['교육 철학', `${LUMEN_BASE}/about#philosophy`],
      ['연혁과 강사진', `${LUMEN_BASE}/about#history`],
      ['오시는 길', `${LUMEN_BASE}/about#location`],
    ],
  },
  ...DIVISIONS.map((d) => ({
    label: d.name,
    href: `${LUMEN_BASE}/courses?d=${d.key}`,
    sub: [
      ['교육 과정', `${LUMEN_BASE}/courses?d=${d.key}`],
      ['주간 시간표', `${LUMEN_BASE}/courses?d=${d.key}#week`],
      ['반 편성 기준', `${LUMEN_BASE}/courses?d=${d.key}#levels`],
      ['상담 문의', `${LUMEN_BASE}/consult?d=${d.key}`],
    ] as [string, string][],
  })),
  {
    label: '합격·소식',
    href: `${LUMEN_BASE}/news`,
    sub: [
      ['합격 후기', `${LUMEN_BASE}/news#reviews`],
      ['학원 소식', `${LUMEN_BASE}/news#notice`],
      ['설명회 일정', `${LUMEN_BASE}/news#events`],
      ['루멘 TV', `${LUMEN_BASE}#tv`],
    ],
  },
]

export function formatShortDate(iso: string): string {
  const [, m, d] = iso.split('-')
  return `${m}.${d}`
}
