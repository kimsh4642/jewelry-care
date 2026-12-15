import { useState } from 'react'
import { CLEANING_DAYS, GUIDES, MATERIALS } from '../data'
import Birthstone from './Birthstone'

// SCR-04 관리 가이드 (FR-11)
type Props = {
  showAd: boolean // 무료 플랜이면 광고 영역 보이기
}

export default function Guide({ showAd }: Props) {
  const [material, setMaterial] = useState(MATERIALS[0])
  const guide = GUIDES[material]

  return (
    <div className="guide-grid">
      <section className="card">
        <h2>📖 소재별 관리 가이드</h2>
        <div className="chips">
          {MATERIALS.map((m) => (
            <button
              key={m}
              className={m === material ? 'chip active' : 'chip'}
              onClick={() => setMaterial(m)}
            >
              {m}
            </button>
          ))}
        </div>

        <p className="muted">권장 세척 주기: {CLEANING_DAYS[material]}일마다</p>

        <div className="guide-item">
          <h3>🧼 세척법</h3>
          <p>{guide.clean}</p>
        </div>
        <div className="guide-item">
          <h3>📦 보관법</h3>
          <p>{guide.store}</p>
        </div>
        <div className="guide-item">
          <h3>⚠️ 주의사항</h3>
          <p>{guide.caution}</p>
        </div>

        {/* NFR-07 신뢰성 안내 */}
        <p className="source">
          보석감정사 자격 보유자가 정리한 일반적인 관리 기준이에요. 고가 주얼리는 전문점 관리를
          권장해요.
        </p>
      </section>
      {/* 수익 모델: 관리 가이드와 연결된 세척용품 광고 (무료 플랜만) */}
      {showAd && (
        <section className="card ad">
          <span className="ad-label">AD · 광고 영역 예시</span>
          <h3>{material} 주얼리 세척용품 추천</h3>
          <p className="muted">
            관리 가이드를 보는 순간 필요한 세척용품을 연결하는 제휴 광고 자리예요. 케어 플러스에서는
            보이지 않아요.
          </p>
        </section>
      )}
      <Birthstone />
    </div>
  )
}
