import { useState, type FormEvent } from 'react'
import { MATERIALS, TYPES, type Jewelry } from '../data'
import { today } from '../utils'

type Props = {
  editing: Jewelry | null // 수정할 주얼리 (없으면 새로 등록)
  onSave: (item: Jewelry) => void
  onCancel: () => void
}

// SCR-03 주얼리 등록·수정 (FR-01, FR-02, FR-03)
export default function JewelryForm({ editing, onSave, onCancel }: Props) {
  const [name, setName] = useState(editing?.name ?? '')
  const [type, setType] = useState(editing?.type ?? TYPES[0])
  const [material, setMaterial] = useState(editing?.material ?? '')
  const [purchaseDate, setPurchaseDate] = useState(editing?.purchaseDate ?? '')
  const [lastCleaned, setLastCleaned] = useState(editing?.lastCleaned ?? today())
  const [error, setError] = useState('')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    // FR-02 입력값 검사
    if (name.trim() === '' || material === '') {
      setError('이름과 소재를 입력해 주세요')
      return
    }
    onSave({
      id: editing?.id ?? String(Date.now()),
      name: name.trim(),
      type,
      material,
      purchaseDate,
      lastCleaned: lastCleaned || today(),
    })
  }

  return (
    <section className="card">
      <h2>{editing ? '✏️ 주얼리 수정' : '💎 주얼리 등록'}</h2>
      <form onSubmit={handleSubmit} className="form">
        <label>
          이름 *
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="예: 진주 귀걸이"
          />
        </label>

        <label>
          종류
          <select value={type} onChange={(e) => setType(e.target.value)}>
            {TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>

        <label>
          소재 *
          <select value={material} onChange={(e) => setMaterial(e.target.value)}>
            <option value="">소재를 골라 주세요</option>
            {MATERIALS.map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
        </label>

        <label>
          구입일 (선택)
          <input
            type="date"
            value={purchaseDate}
            onChange={(e) => setPurchaseDate(e.target.value)}
          />
        </label>

        <label>
          마지막 세척일
          <input
            type="date"
            value={lastCleaned}
            onChange={(e) => setLastCleaned(e.target.value)}
          />
        </label>

        {error && <p className="notice error">{error}</p>}

        <div className="buttons">
          <button type="button" onClick={onCancel}>
            취소
          </button>
          <button type="submit" className="primary">
            저장
          </button>
        </div>
      </form>
    </section>
  )
}
