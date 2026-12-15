import { useState, type FormEvent } from 'react'
import type { Review } from '../data'
import { loadReviews, saveMyReviews, today } from '../utils'

const TAGS = ['사용 의향 있음', '구독 의향 있음', '지인 추천 의향', '개선 의견']

// 앱 리뷰 — 가족 인터뷰 리뷰 + 직접 남기는 리뷰
export default function Reviews() {
  const [list, setList] = useState<Review[]>(loadReviews())
  const [name, setName] = useState('')
  const [tag, setTag] = useState(TAGS[0])
  const [text, setText] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (name.trim() === '' || text.trim() === '') {
      setError('이름과 의견을 입력해 주세요')
      return
    }
    const review: Review = {
      id: String(Date.now()),
      name: name.trim(),
      role: '사용자',
      tag,
      text: text.trim(),
      date: today(),
    }
    const newList = [review, ...list]
    setList(newList)
    saveMyReviews(newList)
    setName('')
    setText('')
    setError('')
  }

  function handleDelete(id: string) {
    if (!window.confirm('이 리뷰를 지울까요?')) return
    const newList = list.filter((r) => r.id !== id)
    setList(newList)
    saveMyReviews(newList)
  }

  const count = (t: string) => list.filter((r) => r.tag === t).length

  return (
    <div className="page-stack">
      <section className="card">
        <h2>⭐ 앱 리뷰</h2>
        <p className="muted">배포한 사이트를 가족 3명에게 직접 써 보게 하고 들은 의견이에요.</p>
        <div className="tag-count">
          {TAGS.map((t) => (
            <span key={t} className="count-chip">
              {t} <b>{count(t)}</b>
            </span>
          ))}
        </div>
      </section>

      <div className="review-grid">
        {list.map((r) => (
          <article key={r.id} className={r.seed ? 'card review seed' : 'card review'}>
            <div className="review-head">
              <div className="avatar">{r.name.slice(0, 1)}</div>
              <div>
                <strong>{r.name}</strong>
                <span className="muted">{r.role}</span>
              </div>
              <span className="tag">{r.tag}</span>
            </div>
            <p className="review-text">“{r.text}”</p>
            <div className="review-foot">
              <span className="muted">
                {r.date}
                {r.seed && ' · 가족 인터뷰'}
              </span>
              {!r.seed && (
                <button className="small danger" onClick={() => handleDelete(r.id)}>
                  삭제
                </button>
              )}
            </div>
          </article>
        ))}
      </div>

      <section className="card">
        <h2>✍️ 리뷰 남기기</h2>
        <form onSubmit={handleSubmit} className="form review-form">
          <label>
            이름
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="예: 친구 민지" />
          </label>
          <label>
            의향
            <select value={tag} onChange={(e) => setTag(e.target.value)}>
              {TAGS.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <label className="full">
            의견
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder="써 보니 어땠는지 알려 주세요" />
          </label>
          {error && <p className="notice error full">{error}</p>}
          <div className="buttons full">
            <button type="submit" className="primary">
              리뷰 등록
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}
