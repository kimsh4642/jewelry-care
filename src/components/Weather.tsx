import { useEffect, useState } from 'react'
import { REGIONS } from '../data'
import { loadRegion, saveRegion } from '../utils'

type WeatherInfo = { humidity: number; rainChance: number }

// FR-12 ~ FR-15 오늘의 주얼리 날씨 (Open-Meteo API)
export default function Weather() {
  const [region, setRegion] = useState(loadRegion())
  const [weather, setWeather] = useState<WeatherInfo | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  async function fetchWeather(name: string) {
    setLoading(true)
    setError(false)
    const { lat, lon } = REGIONS[name]
    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
      `&current=relative_humidity_2m&daily=precipitation_probability_max` +
      `&timezone=Asia%2FSeoul&forecast_days=1`
    try {
      const res = await fetch(url)
      if (!res.ok) throw new Error('응답 오류')
      const data = await res.json()
      setWeather({
        humidity: data.current.relative_humidity_2m,
        rainChance: data.daily.precipitation_probability_max[0] ?? 0,
      })
    } catch {
      setError(true) // FR-15 오류 처리
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchWeather(region)
  }, [region])

  function changeRegion(name: string) {
    setRegion(name)
    saveRegion(name) // FR-12 다음 접속 때도 유지
  }

  // FR-14 습도 70% 이상 또는 강수 확률 50% 이상이면 주의
  const isRisky = weather && (weather.humidity >= 70 || weather.rainChance >= 50)

  return (
    <section className="card">
      <h2>☁️ 오늘의 주얼리 날씨</h2>
      <label className="region">
        지역
        <select value={region} onChange={(e) => changeRegion(e.target.value)}>
          {Object.keys(REGIONS).map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
      </label>

      {loading && <p className="muted">날씨를 불러오는 중이에요...</p>}

      {!loading && error && (
        <div className="notice error">
          <p>날씨 정보를 불러오지 못했어요</p>
          <button onClick={() => fetchWeather(region)}>다시 시도</button>
        </div>
      )}

      {!loading && weather && !error && (
        <>
          <div className="weather-row">
            <div>
              <span className="big">{weather.humidity}%</span>
              <span className="muted">현재 습도</span>
            </div>
            <div>
              <span className="big">{weather.rainChance}%</span>
              <span className="muted">오늘 강수 확률</span>
            </div>
          </div>
          {isRisky ? (
            <p className="notice warn">💧 오늘은 은·진주 착용에 주의하세요</p>
          ) : (
            <p className="notice ok">☀️ 오늘은 어떤 주얼리든 착용하기 좋은 날이에요</p>
          )}
        </>
      )}
      <p className="source">날씨 데이터: Open-Meteo</p>
    </section>
  )
}
