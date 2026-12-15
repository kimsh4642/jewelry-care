import { useState } from 'react'
import { PLANS, type Jewelry, type PlanId } from './data'
import { loadJewelry, loadPlan, sampleJewelry, saveJewelry, savePlan, today } from './utils'
import { deletePdf } from './files'
import Home from './components/Home'
import JewelryList from './components/JewelryList'
import JewelryForm from './components/JewelryForm'
import Wishlist from './components/Wishlist'
import Guide from './components/Guide'
import Business from './components/Business'
import Reviews from './components/Reviews'
import Membership from './components/Membership'

type Page = 'home' | 'box' | 'form' | 'wish' | 'guide' | 'business' | 'reviews' | 'member'

const TABS: { id: Page; icon: string; label: string }[] = [
  { id: 'home', icon: '🏠', label: '홈' },
  { id: 'box', icon: '💎', label: '내 주얼리' },
  { id: 'wish', icon: '🤍', label: '위시리스트' },
  { id: 'guide', icon: '📖', label: '케어 가이드' },
  { id: 'business', icon: '📈', label: '사업성' },
  { id: 'reviews', icon: '⭐', label: '리뷰' },
  { id: 'member', icon: '👑', label: '멤버십' },
]

const TITLES: Record<Page, string> = {
  home: '오늘의 주얼리 케어',
  box: '내 주얼리',
  form: '내 주얼리',
  wish: '위시리스트',
  guide: '케어 가이드',
  business: '사업성',
  reviews: '리뷰',
  member: '멤버십',
}

export default function App() {
  const [page, setPage] = useState<Page>('home')
  const [list, setList] = useState<Jewelry[]>(loadJewelry())
  const [editing, setEditing] = useState<Jewelry | null>(null)
  const [plan, setPlan] = useState<PlanId>(loadPlan())

  const slots = PLANS.find((p) => p.id === plan)!.slots

  // 목록을 바꿀 때마다 localStorage에도 저장 (새로고침해도 유지)
  function update(newList: Jewelry[]): boolean {
    if (!saveJewelry(newList)) return false
    setList(newList)
    return true
  }

  function go(next: Page) {
    setPage(next)
    window.scrollTo(0, 0)
  }

  function openForm(item: Jewelry | null) {
    // 새로 등록할 때 보관함이 가득 찼으면 멤버십 안내
    if (item === null && list.length >= slots) {
      if (window.confirm(`보관함 ${slots}칸이 모두 찼어요.\n케어 플러스로 20칸을 더 늘려 볼까요?`)) {
        go('member')
      }
      return
    }
    setEditing(item)
    go('form')
  }

  function handleSave(item: Jewelry): boolean {
    const exists = list.some((j) => j.id === item.id)
    const ok = update(exists ? list.map((j) => (j.id === item.id ? item : j)) : [...list, item])
    if (ok) {
      setEditing(null)
      go('box')
    }
    return ok
  }

  function handleDelete(id: string) {
    update(list.filter((j) => j.id !== id))
    deletePdf(id).catch(() => {}) // 첨부한 PDF도 함께 지우기
  }

  // 시연용 예시 5개 추가 (보관함 칸 수까지만)
  function handleSamples() {
    const room = slots - list.length
    if (room <= 0) {
      window.alert(`보관함 ${slots}칸이 모두 찼어요.`)
      return
    }
    update([...list, ...sampleJewelry().slice(0, room)])
  }

  function handleClean(id: string) {
    update(list.map((j) => (j.id === id ? { ...j, lastCleaned: today() } : j)))
  }

  function changePlan(id: PlanId) {
    setPlan(id)
    savePlan(id)
  }

  const current = page === 'form' ? 'box' : page

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <p className="eyebrow">JEWELRY CARE</p>
          <h1>쥬얼리 케어</h1>
          <p className="brand-sub">보석감정사가 만든 데일리 주얼리 관리 노트</p>
        </div>
        <nav className="nav">
          {TABS.map((t) => (
            <button key={t.id} className={current === t.id ? 'active' : ''} onClick={() => go(t.id)}>
              <span className="nav-icon">{t.icon}</span>
              <span className="nav-label">{t.label}</span>
            </button>
          ))}
        </nav>
        <div className="side-plan">
          <span className="muted">내 플랜</span>
          <strong>{PLANS.find((p) => p.id === plan)!.name}</strong>
          <span className="muted">
            보관함 {list.length} / {slots}칸
          </span>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <h2>{TITLES[page]}</h2>
          <span className="muted">{today()}</span>
        </header>

        {page === 'home' && <Home list={list} onClean={handleClean} onAdd={() => openForm(null)} />}
        {page === 'box' && (
          <JewelryList
            list={list}
            slots={slots}
            onAdd={() => openForm(null)}
            onEdit={(item) => openForm(item)}
            onDelete={handleDelete}
            onSamples={handleSamples}
          />
        )}
        {page === 'form' && (
          <JewelryForm key={editing?.id ?? 'new'} editing={editing} onSave={handleSave} onCancel={() => go('box')} />
        )}
        {page === 'wish' && <Wishlist />}
        {page === 'guide' && <Guide showAd={plan === 'free'} />}
        {page === 'business' && <Business onGo={go} />}
        {page === 'reviews' && <Reviews />}
        {page === 'member' && <Membership plan={plan} count={list.length} onChange={changePlan} />}
      </main>
    </div>
  )
}
