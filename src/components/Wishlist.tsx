import { useState, type FormEvent } from 'react'
import type { Wish } from '../data'
import { compressImage, loadWishes, sampleWishes, saveWishes } from '../utils'

// 위시리스트 — 사고 싶은 주얼리를 사진과 함께 모아두기 (무료 · 무제한)
export default function Wishlist() {
  const [list, setList] = useState<Wish[]>(loadWishes())
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [brand, setBrand] = useState('')
  const [price, setPrice] = useState('')
  const [photo, setPhoto] = useState('')
  const [memo, setMemo] = useState('')
  const [error, setError] = useState('')

  function update(newList: Wish[]) {
    if (saveWishes(newList)) {
      setList(newList)
      return true
    }
    setError('저장 공간이 부족해요. 사진이 있는 항목을 몇 개 지워 주세요')
    return false
  }

  async function handlePhoto(file: File | undefined) {
    if (!file) return
    try {
      setPhoto(await compressImage(file))
    } catch {
      setError('사진을 불러오지 못했어요')
    }
  }

  function reset() {
    setName('')
    setBrand('')
    setPrice('')
    setPhoto('')
    setMemo('')
    setError('')
    setOpen(false)
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (name.trim() === '') {
      setError('이름을 입력해 주세요')
      return
    }
    const item: Wish = {
      id: String(Date.now()),
      name: name.trim(),
      brand: brand.trim(),
      price,
      photo,
      memo: memo.trim(),
    }
    if (update([item, ...list])) reset()
  }

  function handleDelete(item: Wish) {
    if (window.confirm(`'${item.name}'을(를) 위시리스트에서 지울까요?`)) {
      update(list.filter((w) => w.id !== item.id))
    }
  }

  const total = list.reduce((sum, w) => sum + (Number(w.price) || 0), 0)

  return (
    <div className="page-stack">
      <section className="card">
        <div className="title-row">
          <h2>🤍 위시리스트</h2>
          {!open && (
            <div className="buttons">
              <button className="small" onClick={() => update([...sampleWishes(), ...list])}>
                ✨ 예시 5개 넣기
              </button>
              <button className="primary small" onClick={() => setOpen(true)}>
                + 담기
              </button>
            </div>
          )}
        </div>
        <p className="muted">
          매장에서 찍은 사진과 함께 사고 싶은 주얼리를 모아 두세요 · 무료로 무제한
        </p>
        {list.length > 0 && (
          <p className="wish-total">
            {list.length}개{total > 0 && ` · 합계 ${total.toLocaleString('ko-KR')}원`}
          </p>
        )}

        {open && (
          <form onSubmit={handleSubmit} className="form wish-form">
            <label>
              이름 *
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="예: 알함브라 목걸이" />
            </label>
            <label>
              브랜드
              <input value={brand} onChange={(e) => setBrand(e.target.value)} placeholder="예: 반클리프 아펠" />
            </label>
            <label>
              가격 (원)
              <input type="number" min="0" value={price} onChange={(e) => setPrice(e.target.value)} />
            </label>
            <label>
              사진
              <input type="file" accept="image/*" onChange={(e) => handlePhoto(e.target.files?.[0])} />
            </label>
            {photo && <img className="wish-preview" src={photo} alt="선택한 사진 미리보기" />}
            <label>
              메모
              <input value={memo} onChange={(e) => setMemo(e.target.value)} placeholder="예: 생일 선물로 받고 싶음" />
            </label>
            {error && <p className="notice error">{error}</p>}
            <div className="buttons">
              <button type="button" onClick={reset}>
                취소
              </button>
              <button type="submit" className="primary">
                저장
              </button>
            </div>
          </form>
        )}
      </section>

      {list.length === 0 && !open && (
        <section className="card empty">
          <p>아직 담은 주얼리가 없어요</p>
        </section>
      )}

      <div className="grid">
        {list.map((w) => (
          <article key={w.id} className="jewel-card wish-card">
            {w.photo ? (
              <img src={w.photo} alt={w.name} />
            ) : (
              <div className="no-photo">💍</div>
            )}
            {w.brand && <span className="tag light">{w.brand}</span>}
            <h3>{w.name}</h3>
            {w.price && <p className="due">{Number(w.price).toLocaleString('ko-KR')}원</p>}
            {w.memo && <p className="due">{w.memo}</p>}
            <div className="buttons">
              <button className="small danger" onClick={() => handleDelete(w)}>
                삭제
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
