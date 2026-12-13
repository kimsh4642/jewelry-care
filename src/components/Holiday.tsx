import { useEffect, useState } from 'react'
import { today } from '../utils'

type Holiday = { date: string; localName: string }

// 다가오는 공휴일 (Nager.Date API)
export default function Holiday() {
  const [holiday, setHoliday] = useState<Holiday | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  async function fetchHoliday() {
    setLoading(true)
    setError(false)
    try {
      const res = await fetch('https://date.nager.at/api/v3/NextPublicHolidays/KR')
      if (!res.ok) throw new Error('응답 오류')
      const data: Holiday[] = await res.json()
      setHoliday(data[0] ?? null)
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchHoliday()
  }, [])

  // 오늘부터 공휴일까지 남은 날 수
  function daysLeft(date: string) {
    const [y, m, d] = date.split('-').map(Number)
    const [ty, tm, td] = today().split('-').map(Number)
    const diff = new Date(y, m - 1, d).getTime() - new Date(ty, tm - 1, td).getTime()
    return Math.round(diff / (1000 * 60 * 60 * 24))
  }

  return (
    <section className="card">
      <h2>📅 다가오는 공휴일</h2>

      {loading && <p className="muted">공휴일을 불러오는 중이에요...</p>}

      {!loading && error && (
        <div className="notice error">
          <p>공휴일 정보를 불러오지 못했어요</p>
          <button onClick={fetchHoliday}>다시 시도</button>
        </div>
      )}

      {!loading && !error && holiday && (
        <>
          <div className="holiday">
            <div>
              <strong>{holiday.localName}</strong>
              <span className="muted">{holiday.date}</span>
            </div>
            <span className="dday">
              {daysLeft(holiday.date) === 0 ? 'D-DAY' : `D-${daysLeft(holiday.date)}`}
            </span>
          </div>
          <p className="notice ok">✨ 외출 전에 '세척할 때 된 주얼리'를 미리 확인해 보세요</p>
        </>
      )}
      <p className="source">공휴일 데이터: Nager.Date</p>
    </section>
  )
}
