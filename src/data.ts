// 코드 안에 두는 상수 데이터 (요구사항 정의서 4. 데이터 항목)

export type Jewelry = {
  id: string
  name: string
  type: string // 반지, 귀걸이, 목걸이, 팔찌, 기타
  material: string // 은, 진주, 금, 도금, 스테인리스, 기타
  purchaseDate: string // YYYY-MM-DD (선택)
  lastCleaned: string // YYYY-MM-DD
  photo?: string // 압축한 사진 (data URL, 선택)
  pdfName?: string // 첨부한 감정서·보증서 PDF 이름 (파일은 IndexedDB에 저장)
}

export const TYPES = ['반지', '귀걸이', '목걸이', '팔찌', '기타']

// 소재별 권장 세척 주기 (일) — 보석감정사 검수 후 숫자만 바꾸면 됩니다
export const CLEANING_DAYS: Record<string, number> = {
  은: 14,
  도금: 14,
  진주: 30,
  금: 30,
  스테인리스: 30,
  기타: 30,
}

export const MATERIALS = Object.keys(CLEANING_DAYS)

// 소재별 관리 가이드 (세척법 · 보관법 · 주의사항)
export const GUIDES: Record<string, { clean: string; store: string; caution: string }> = {
  은: {
    clean: '부드러운 천으로 닦고, 변색이 생기면 실버 전용 클리너나 미지근한 물과 중성세제로 가볍게 세척한 뒤 물기를 완전히 말려요.',
    store: '공기와 습기를 막기 위해 지퍼백이나 밀폐 파우치에 하나씩 넣어 보관해요.',
    caution: '온천, 바닷물, 향수, 고무 밴드에 닿으면 빨리 변색돼요.',
  },
  도금: {
    clean: '마른 극세사 천으로 가볍게 닦아요. 연마제가 든 클리너는 도금을 벗겨 내니 쓰지 않아요.',
    store: '다른 주얼리와 부딪히지 않게 칸이 나뉜 곳에 따로 보관해요.',
    caution: '물, 땀, 화장품에 자주 닿으면 도금이 빨리 벗겨져요. 샤워·운동 전에 빼 주세요.',
  },
  진주: {
    clean: '착용 후 마른 천으로 땀과 화장품을 닦아 주고, 가끔 살짝 적신 천으로 닦은 뒤 그늘에서 말려요.',
    store: '긁히지 않게 부드러운 천 주머니에 따로 보관하고, 밀폐 비닐보다는 통풍되는 곳이 좋아요.',
    caution: '산·향수·헤어스프레이에 약해요. "화장 후 마지막에 착용, 가장 먼저 빼기"를 기억하세요.',
  },
  금: {
    clean: '미지근한 물에 중성세제를 풀어 부드러운 솔로 닦고 헹군 뒤 말려요.',
    store: '경도가 낮아 긁히기 쉬우니 다른 주얼리와 닿지 않게 따로 보관해요.',
    caution: '염소(수영장, 락스)에 닿으면 손상될 수 있어요.',
  },
  스테인리스: {
    clean: '중성세제를 푼 물로 씻고 마른 천으로 물기를 닦아요.',
    store: '변색에 강하지만 다른 주얼리를 긁을 수 있어 따로 보관해요.',
    caution: '코팅된 제품은 연마제로 닦으면 코팅이 벗겨져요.',
  },
  기타: {
    clean: '마른 천으로 가볍게 닦고, 소재를 모를 때는 물 세척을 피해요.',
    store: '하나씩 파우치에 넣어 서로 부딪히지 않게 보관해요.',
    caution: '소재가 확실하지 않다면 구입처나 전문가에게 확인해 주세요.',
  },
}

// 월별 탄생석 — wiki는 위키백과 문서 이름 후보 (앞에서부터 차례로 찾아요)
// 경도와 관리 난이도는 보석감정사 검수 후 수정하세요
export const BIRTHSTONES: {
  name: string
  wiki: string[]
  hardness: string
  level: '쉬움' | '보통' | '어려움'
  tip: string
}[] = [
  { name: '가넷 (석류석)', wiki: ['석류석', '가넷'], hardness: '6.5~7.5', level: '보통', tip: '강한 충격과 급격한 온도 변화를 피해요' },
  { name: '자수정', wiki: ['자수정'], hardness: '7', level: '보통', tip: '햇빛에 오래 두면 색이 옅어질 수 있어요' },
  { name: '아쿠아마린', wiki: ['아쿠아마린', '남옥', '녹주석'], hardness: '7.5~8', level: '쉬움', tip: '단단한 편이지만 다른 보석과 따로 보관해요' },
  { name: '다이아몬드', wiki: ['다이아몬드'], hardness: '10', level: '쉬움', tip: '기름때가 잘 붙어 자주 닦아 주면 광채가 살아나요' },
  { name: '에메랄드', wiki: ['에메랄드'], hardness: '7.5~8', level: '어려움', tip: '내포물이 많아 충격과 초음파 세척을 피해요' },
  { name: '진주', wiki: ['진주'], hardness: '2.5~4.5', level: '어려움', tip: '산·향수에 약해 착용 후 바로 닦아 주세요' },
  { name: '루비', wiki: ['루비'], hardness: '9', level: '쉬움', tip: '단단해서 중성세제 세척이 가능해요' },
  { name: '페리도트', wiki: ['페리도트', '감람석'], hardness: '6.5~7', level: '보통', tip: '산에 약하고 긁히기 쉬워 따로 보관해요' },
  { name: '사파이어', wiki: ['사파이어'], hardness: '9', level: '쉬움', tip: '단단해서 중성세제 세척이 가능해요' },
  { name: '오팔', wiki: ['오팔', '단백석'], hardness: '5.5~6.5', level: '어려움', tip: '수분을 머금고 있어 건조하거나 뜨거운 곳을 피해요' },
  { name: '토파즈', wiki: ['토파즈', '황옥'], hardness: '8', level: '보통', tip: '한 방향으로 쪼개지기 쉬워 충격을 피해요' },
  { name: '터키석', wiki: ['터키석'], hardness: '5~6', level: '어려움', tip: '구멍이 많아 물·화장품·기름이 스며들 수 있어요' },
]

// 지역 좌표 (위도, 경도)
export const REGIONS: Record<string, { lat: number; lon: number }> = {
  서울: { lat: 37.5665, lon: 126.978 },
  대전: { lat: 36.3504, lon: 127.3845 },
  대구: { lat: 35.8714, lon: 128.6014 },
  광주: { lat: 35.1595, lon: 126.8526 },
  부산: { lat: 35.1796, lon: 129.0756 },
  제주: { lat: 33.4996, lon: 126.5312 },
}

// ---------- 위시리스트 ----------
export type Wish = {
  id: string
  name: string
  brand: string
  price: string // 원 단위 숫자 문자열 (선택)
  photo: string // 압축한 사진 (data URL, 선택)
  memo: string
}

// ---------- 멤버십 (수익 모델) ----------
export const FREE_LIMIT = 10 // 무료로 등록할 수 있는 주얼리 수

export type PlanId = 'free' | 'monthly' | 'yearly'

export const PLANS: { id: PlanId; name: string; price: string; slots: number; perks: string[] }[] = [
  {
    id: 'free',
    name: '무료',
    price: '0원',
    slots: 10,
    perks: ['주얼리 10칸', '세척 알림 · 관리 가이드', '위시리스트 무제한'],
  },
  {
    id: 'monthly',
    name: '케어 플러스 월간',
    price: '월 1,200원',
    slots: 30,
    perks: ['주얼리 30칸 (+20칸)', '무료 플랜의 모든 기능', '광고 없이 보기'],
  },
  {
    id: 'yearly',
    name: '케어 플러스 연간',
    price: '연 12,000원',
    slots: 30,
    perks: ['월간과 같은 혜택', '2개월분 할인 (월 1,000원꼴)', '광고 없이 보기'],
  },
]

// ---------- 리뷰 ----------
export type Review = {
  id: string
  name: string
  role: string // 예: 주얼리 업계 종사
  tag: string // 예: 사용 의향 높음
  text: string
  date: string
  seed?: boolean // 가족 인터뷰로 미리 넣어 둔 리뷰
}

// 배포 후 가족 3명에게 직접 써 보게 하고 들은 의견
export const SEED_REVIEWS: Review[] = [
  {
    id: 'seed-mom',
    name: '엄마',
    role: '주얼리 업계 종사',
    tag: '사용 의향 높음',
    text: '쥬얼리 업계에서 일하고 있어서 엄청 자주 사용할 것 같아요.',
    date: '2026-12-13',
    seed: true,
  },
  {
    id: 'seed-dad',
    name: '아빠',
    role: '골드바 · 자산 관리 관점',
    tag: '구독 의향 있음',
    text: '골드바 관리나 자산 관리 차원에서 쓸 것 같아요. 월 1,200원은 요즘 물가에 굉장히 싼 편이라 써 볼 만해요.',
    date: '2026-12-13',
    seed: true,
  },
  {
    id: 'seed-brother',
    name: '오빠',
    role: '비구독 사용자',
    tag: '지인 추천 의향',
    text: '구독까지는 안 할 것 같지만, 쥬얼리를 많이 가진 친구에게 소개해 줄 것 같아요.',
    date: '2026-12-13',
    seed: true,
  },
]

// ---------- 시연용 예시 데이터 ----------
// 마지막 세척일은 오늘 기준 며칠 전 (일부는 세척할 때가 지나 홈에 보여요)
export const SAMPLE_JEWELRY: { name: string; type: string; material: string; daysAgo: number }[] = [
  { name: '은 반지', type: '반지', material: '은', daysAgo: 20 },
  { name: '담수 진주 귀걸이', type: '귀걸이', material: '진주', daysAgo: 6 },
  { name: '도금 레이어드 목걸이', type: '목걸이', material: '도금', daysAgo: 16 },
  { name: '14K 체인 팔찌', type: '팔찌', material: '금', daysAgo: 10 },
  { name: '스테인리스 링', type: '반지', material: '스테인리스', daysAgo: 3 },
]

export const SAMPLE_WISHES: { name: string; brand: string; memo: string }[] = [
  { name: '러브 브레이슬릿', brand: '까르띠에', memo: '졸업 선물 후보' },
  { name: '빈티지 알함브라 목걸이', brand: '반클리프 아펠', memo: '매장에서 착용해 봄' },
  { name: 'T 스마일 목걸이', brand: '티파니', memo: '데일리용으로 갖고 싶음' },
  { name: '세르펜티 반지', brand: '불가리', memo: '기념일 선물로' },
  { name: '진주 드롭 귀걸이', brand: '', memo: '엄마 생일 선물 후보' },
]
