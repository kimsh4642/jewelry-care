import { useEffect, useState } from 'react'
import { BIRTHSTONES } from '../data'

const LEVEL_CLASS: Record<string, string> = { 쉬움: 'easy', 보통: 'normal', 어려움: 'hard' }

// 탄생석 가이드 (위키백과 API) — FR-20
export default function Birthstone() {
  const [month, setMonth] = useState(new Date().getMonth() + 1)
  const [summary, setSummary] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  const stone = BIRTHSTONES[month - 1]

  // 위키백과에서 문서 요약 가져오기 (후보 이름을 차례로 시도)
  async function fetchSummary() {
    setLoading(true)
    setError(false)
    setSummary('')
    try {
      for (const title of stone.wiki) {
        const url =
          'https://ko.wikipedia.org/w/api.php?action=query&prop=extracts&exintro=1' +
          `&explaintext=1&redirects=1&format=json&origin=*&titles=${encodeURIComponent(title)}`
        const res = await fetch(url)
        if (!res.ok) throw new Error('응답 오류')
        const data = await res.json()
        const page: any = Object.values(data.query.pages)[0]
        if (page && !('missing' in page) && page.extract) {
          // 첫 두 문장만 보여주기
          const text = page.extract.split('. ').slice(0, 2).join('. ')
          setSummary(text.endsWith('.') ? text : text + '.')
          return
        }
      }
      setSummary('위키백과에서 설명을 찾지 못했어요.')
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchSummary()
  }, [month])

  return (
    <section className="card">
      <h2>🎂 탄생석 가이드</h2>
      <label className="region">
        태어난 달
        <select value={month} onChange={(e) => setMonth(Number(e.target.value))}>
          {BIRTHSTONES.map((_, i) => (
            <option key={i} value={i + 1}>
              {i + 1}월
            </option>
          ))}
        </select>
      </label>

      <div className="stone">
        <h3>{stone.name}</h3>
        <span className={`level ${LEVEL_CLASS[stone.level]}`}>관리 난이도: {stone.level}</span>
      </div>
      <p className="muted">모스 경도 {stone.hardness} · {stone.tip}</p>

      {loading && <p className="muted">위키백과에서 불러오는 중이에요...</p>}

      {!loading && error && (
        <div className="notice error">
          <p>위키백과 정보를 불러오지 못했어요</p>
          <button onClick={fetchSummary}>다시 시도</button>
        </div>
      )}

      {!loading && !error && summary && <p className="wiki">{summary}</p>}

      <p className="source">보석 설명: 위키백과 (CC BY-SA)</p>
    </section>
  )
}
