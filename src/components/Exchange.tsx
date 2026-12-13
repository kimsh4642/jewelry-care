import { useEffect, useState } from 'react'

const CURRENCIES = ['USD', 'EUR', 'JPY']

// 직구 원화 계산기 (Frankfurter API)
export default function Exchange() {
  const [currency, setCurrency] = useState('USD')
  const [price, setPrice] = useState('')
  const [rate, setRate] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  async function fetchRate(code: string) {
    setLoading(true)
    setError(false)
    try {
      const res = await fetch(`https://api.frankfurter.dev/v1/latest?base=${code}&symbols=KRW`)
      if (!res.ok) throw new Error('응답 오류')
      const data = await res.json()
      setRate(data.rates.KRW)
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRate(currency)
  }, [currency])

  const won = rate && price ? Math.round(Number(price) * rate) : null

  return (
    <section className="card">
      <h2>💱 직구 원화 계산기</h2>
      <p className="muted">해외 주얼리 가격을 오늘 환율로 계산해요</p>

      <div className="exchange">
        <select value={currency} onChange={(e) => setCurrency(e.target.value)}>
          {CURRENCIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <input
          type="number"
          min="0"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="가격 입력"
        />
      </div>

      {loading && <p className="muted">환율을 불러오는 중이에요...</p>}

      {!loading && error && (
        <div className="notice error">
          <p>환율 정보를 불러오지 못했어요</p>
          <button onClick={() => fetchRate(currency)}>다시 시도</button>
        </div>
      )}

      {!loading && !error && rate && (
        <>
          <p className="muted">
            1 {currency} = {rate.toLocaleString('ko-KR')}원
          </p>
          {won !== null && <p className="won">약 {won.toLocaleString('ko-KR')}원</p>}
        </>
      )}
      <p className="source">환율 데이터: Frankfurter (유럽중앙은행 기준, 관세·배송비 제외)</p>
    </section>
  )
}
