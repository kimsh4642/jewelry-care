import type { Jewelry } from '../data'
import { needsCleaning, nextCleaningDate } from '../utils'
import Weather from './Weather'
import Holiday from './Holiday'
import Exchange from './Exchange'

type Props = {
  list: Jewelry[]
  onClean: (id: string) => void
  onAdd: () => void
}

// SCR-01 홈
export default function Home({ list, onClean, onAdd }: Props) {
  const dirty = list.filter(needsCleaning)

  return (
    <div className="home-grid">
      {/* FR-09 세척할 때 된 주얼리 */}
      <section className="card span-2">
        <h2>🧼 세척할 때 된 주얼리</h2>
        {list.length === 0 ? (
          <div className="empty">
            <p>아직 등록된 주얼리가 없어요</p>
            <button className="primary" onClick={onAdd}>
              주얼리 등록하기
            </button>
          </div>
        ) : dirty.length === 0 ? (
          <p className="notice ok">✨ 모든 주얼리가 깨끗해요</p>
        ) : (
          <ul className="clean-list">
            {dirty.map((item) => (
              <li key={item.id}>
                <div>
                  <strong>{item.name}</strong>
                  <span className="muted">
                    {item.material} · 세척 예정일 {nextCleaningDate(item)}
                  </span>
                </div>
                {/* FR-10 세척 완료 기록 */}
                <button className="primary small" onClick={() => onClean(item.id)}>
                  세척 완료
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <Weather />
      <Holiday />
      <Exchange />
    </div>
  )
}
