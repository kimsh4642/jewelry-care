import { CLEANING_DAYS, SAMPLE_JEWELRY, SAMPLE_WISHES, SEED_REVIEWS, type Jewelry, type PlanId, type Review, type Wish } from './data'

const JEWELRY_KEY = 'jewelryBox'
const REGION_KEY = 'selectedRegion'

// ---------- localStorage ----------
// 처음 방문하면 예시 5개를 보여줘요
export function loadJewelry(): Jewelry[] {
  try {
    const saved = localStorage.getItem(JEWELRY_KEY)
    return saved ? JSON.parse(saved) : sampleJewelry()
  } catch {
    return []
  }
}

// 사진 때문에 저장 공간이 부족하면 false를 돌려줘요
export function saveJewelry(list: Jewelry[]): boolean {
  try {
    localStorage.setItem(JEWELRY_KEY, JSON.stringify(list))
    return true
  } catch {
    return false
  }
}

export function loadRegion(): string {
  return localStorage.getItem(REGION_KEY) || '대전'
}

export function saveRegion(region: string) {
  localStorage.setItem(REGION_KEY, region)
}

// ---------- 날짜 계산 ----------
// 오늘 날짜를 'YYYY-MM-DD' 형식으로
export function today(): string {
  const d = new Date()
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${mm}-${dd}`
}

// 날짜에 일수를 더하기
export function addDays(date: string, days: number): string {
  const [y, m, d] = date.split('-').map(Number)
  const result = new Date(y, m - 1, d + days)
  const mm = String(result.getMonth() + 1).padStart(2, '0')
  const dd = String(result.getDate()).padStart(2, '0')
  return `${result.getFullYear()}-${mm}-${dd}`
}

// FR-08 다음 세척일 = 마지막 세척일 + 소재별 권장 일수
export function nextCleaningDate(item: Jewelry): string {
  const days = CLEANING_DAYS[item.material] ?? 30
  return addDays(item.lastCleaned, days)
}

// FR-09 세척할 때가 되었는지 (다음 세척일이 오늘이거나 지남)
export function needsCleaning(item: Jewelry): boolean {
  return nextCleaningDate(item) <= today()
}

// ---------- 위시리스트 · 멤버십 저장 ----------

const WISH_KEY = 'wishlist'
const PLAN_KEY = 'plan'

export function loadWishes(): Wish[] {
  try {
    const saved = localStorage.getItem(WISH_KEY)
    return saved ? JSON.parse(saved) : sampleWishes()
  } catch {
    return []
  }
}

// 사진 때문에 저장 공간이 부족하면 false를 돌려줘요
export function saveWishes(list: Wish[]): boolean {
  try {
    localStorage.setItem(WISH_KEY, JSON.stringify(list))
    return true
  } catch {
    return false
  }
}

export function loadPlan(): PlanId {
  return (localStorage.getItem(PLAN_KEY) as PlanId) || 'free'
}

export function savePlan(plan: PlanId) {
  localStorage.setItem(PLAN_KEY, plan)
}

// 사진을 가로 최대 600px JPEG로 줄여서 data URL로 바꾸기
export function compressImage(file: File, maxWidth = 600): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = reject
    reader.onload = () => {
      const img = new Image()
      img.onerror = reject
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width)
        const canvas = document.createElement('canvas')
        canvas.width = Math.round(img.width * scale)
        canvas.height = Math.round(img.height * scale)
        canvas.getContext('2d')!.drawImage(img, 0, 0, canvas.width, canvas.height)
        resolve(canvas.toDataURL('image/jpeg', 0.7))
      }
      img.src = reader.result as string
    }
    reader.readAsDataURL(file)
  })
}

// ---------- 리뷰 저장 ----------
const REVIEW_KEY = 'reviews'

// 가족 인터뷰 리뷰 + 사용자가 남긴 리뷰
export function loadReviews(): Review[] {
  try {
    const saved = localStorage.getItem(REVIEW_KEY)
    const mine: Review[] = saved ? JSON.parse(saved) : []
    return [...mine, ...SEED_REVIEWS]
  } catch {
    return SEED_REVIEWS
  }
}

export function saveMyReviews(list: Review[]) {
  localStorage.setItem(REVIEW_KEY, JSON.stringify(list.filter((r) => !r.seed)))
}

// ---------- 시연용 예시 만들기 ----------
export function sampleJewelry(): Jewelry[] {
  const base = Date.now()
  return SAMPLE_JEWELRY.map((s, i) => ({
    id: `sample-${base}-${i}`,
    name: s.name,
    type: s.type,
    material: s.material,
    purchaseDate: '',
    lastCleaned: addDays(today(), -s.daysAgo),
  }))
}

export function sampleWishes(): Wish[] {
  const base = Date.now()
  return SAMPLE_WISHES.map((s, i) => ({
    id: `sample-${base}-${i}`,
    name: s.name,
    brand: s.brand,
    price: '',
    photo: '',
    memo: s.memo,
  }))
}
