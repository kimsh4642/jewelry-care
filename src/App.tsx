import { useState } from 'react'
import { PLANS, type Jewelry, type PlanId } from './data'
import { loadJewelry, loadPlan, saveJewelry, savePlan, today } from './utils'
import Home from './components/Home'
import JewelryList from './components/JewelryList'
import JewelryForm from './components/JewelryForm'
import Wishlist from './components/Wishlist'
import Guide from './components/Guide'
import Membership from './components/Membership'

type Page = 'home' | 'box' | 'form' | 'wish' | 'guide' | 'member'

export default function App() {
  const [page, setPage] = useState<Page>('home')
  const [list, setList] = useState<Jewelry[]>(loadJewelry())
  const [editing, setEditing] = useState<Jewelry | null>(null)
  const [plan, setPlan] = useState<PlanId>(loadPlan())

  const slots = PLANS.find((p) => p.id === plan)!.slots

  // 목록을 바꿀 때마다 localStorage에도 저장 (새로고침해도 유지)
  function update(newList: Jewelry[]) {
    setList(newList)
    saveJewelry(newList)
  }

  function openForm(item: Jewelry | null) {
    // 새로 등록할 때 보관함이 가득 찼으면 멤버십 안내
    if (item === null && list.length >= slots) {
      if (window.confirm(`보관함 ${slots}칸이 모두 찼어요.\n케어 플러스로 20칸을 더 늘려 볼까요?`)) {
        setPage('member')
      }
      return
    }
    setEditing(item)
    setPage('form')
  }

  function handleSave(item: Jewelry) {
    const exists = list.some((j) => j.id === item.id)
    update(exists ? list.map((j) => (j.id === item.id ? item : j)) : [...list, item])
    setEditing(null)
    setPage('box')
  }

  function handleDelete(id: string) {
    update(list.filter((j) => j.id !== id))
  }

  function handleClean(id: string) {
    update(list.map((j) => (j.id === id ? { ...j, lastCleaned: today() } : j)))
  }

  function changePlan(id: PlanId) {
    setPlan(id)
    savePlan(id)
  }

  const tabs: { id: Page; icon: string; label: string }[] = [
    { id: 'home', icon: '🏠', label: '홈' },
    { id: 'box', icon: '💎', label: '내 주얼리' },
    { id: 'wish', icon: '🤍', label: '위시리스트' },
    { id: 'guide', icon: '📖', label: '케어 가이드' },
    { id: 'member', icon: '👑', label: '멤버십' },
  ]

  return (
    <div className="app">
      <header className="hero">
        <p className="eyebrow">JEWELRY CARE</p>
        <h1>쥬얼리 케어</h1>
        <p>보석감정사가 만든 데일리 주얼리 관리 노트</p>
      </header>

      <main>
        {page === 'home' && (
          <Home list={list} onClean={handleClean} onAdd={() => openForm(null)} />
        )}
        {page === 'box' && (
          <JewelryList
            list={list}
            slots={slots}
            onAdd={() => openForm(null)}
            onEdit={(item) => openForm(item)}
            onDelete={handleDelete}
          />
        )}
        {page === 'form' && (
          <JewelryForm
            key={editing?.id ?? 'new'}
            editing={editing}
            onSave={handleSave}
            onCancel={() => setPage('box')}
          />
        )}
        {page === 'wish' && <Wishlist />}
        {page === 'guide' && <Guide showAd={plan === 'free'} />}
        {page === 'member' && <Membership plan={plan} count={list.length} onChange={changePlan} />}
      </main>

      <nav className="tabbar">
        {tabs.map((t) => (
          <button
            key={t.id}
            className={page === t.id || (page === 'form' && t.id === 'box') ? 'active' : ''}
            onClick={() => setPage(t.id)}
          >
            <span>{t.icon}</span>
            {t.label}
          </button>
        ))}
      </nav>
    </div>
  )
}
