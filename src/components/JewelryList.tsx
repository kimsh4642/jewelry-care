import { useState } from 'react'
import { MATERIALS, type Jewelry } from '../data'
import { needsCleaning, nextCleaningDate } from '../utils'
import { openPdf } from '../files'

type Props = {
  list: Jewelry[]
  slots: number // 멤버십에 따른 보관함 칸 수
  onAdd: () => void
  onEdit: (item: Jewelry) => void
  onDelete: (id: string) => void
  onSamples: () => void // 예시 5개 추가
}

// SCR-02 내 주얼리 (FR-04 ~ FR-08)
export default function JewelryList({ list, slots, onAdd, onEdit, onDelete, onSamples }: Props) {
  const [filter, setFilter] = useState('전체')

  // FR-07 소재별 필터
  const shown = filter === '전체' ? list : list.filter((j) => j.material === filter)

  function handleDelete(item: Jewelry) {
    // FR-04 삭제 전 확인 창
    if (window.confirm(`'${item.name}'을(를) 삭제할까요?`)) {
      onDelete(item.id)
    }
  }

  // FR-06 빈 목록 안내
  if (list.length === 0) {
    return (
      <section className="card empty">
        <p>아직 등록된 주얼리가 없어요</p>
        <div className="buttons center-buttons">
          <button onClick={onSamples}>✨ 예시 5개 넣기</button>
          <button className="primary" onClick={onAdd}>
            주얼리 등록하기
          </button>
        </div>
      </section>
    )
  }

  return (
    <section>
      <div className="list-head">
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option>전체</option>
          {MATERIALS.map((m) => (
            <option key={m}>{m}</option>
          ))}
        </select>
        <button onClick={onSamples}>✨ 예시 5개 넣기</button>
        <span className="slots">
          {list.length} / {slots}칸
        </span>
        <button className="primary" onClick={onAdd}>
          + 등록
        </button>
      </div>

      {shown.length === 0 && <p className="muted center">이 소재의 주얼리가 없어요</p>}

      {/* FR-05 카드 목록 */}
      <div className="grid">
        {shown.map((item) => (
          <article key={item.id} className="jewel-card">
            {item.photo ? (
              <img className="jewel-photo" src={item.photo} alt={item.name} />
            ) : (
              <div className="jewel-photo no-photo">💎</div>
            )}
            <div className="jewel-top">
              <span className="tag">{item.type}</span>
              <span className="tag light">{item.material}</span>
            </div>
            <h3>{item.name}</h3>
            {/* FR-08 다음 세척일 */}
            <p className={needsCleaning(item) ? 'due warn' : 'due'}>
              다음 세척일 {nextCleaningDate(item)}
            </p>
            {item.pdfName && (
              <button className="pdf-btn" onClick={() => openPdf(item.id)} title={item.pdfName}>
                📄 감정서 보기
              </button>
            )}
            <div className="buttons">
              <button className="small" onClick={() => onEdit(item)}>
                수정
              </button>
              <button className="small danger" onClick={() => handleDelete(item)}>
                삭제
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
