import { useState, type FormEvent } from 'react'
import { MATERIALS, TYPES, type Jewelry } from '../data'
import { compressImage, today } from '../utils'
import { savePdf } from '../files'

type Props = {
  editing: Jewelry | null // 수정할 주얼리 (없으면 새로 등록)
  onSave: (item: Jewelry) => boolean // 저장에 성공하면 true
  onCancel: () => void
}

const MAX_PDF_MB = 10

// SCR-03 주얼리 등록·수정 (FR-01, FR-02, FR-03) + 사진 · 감정서 PDF 첨부
export default function JewelryForm({ editing, onSave, onCancel }: Props) {
  const [name, setName] = useState(editing?.name ?? '')
  const [type, setType] = useState(editing?.type ?? TYPES[0])
  const [material, setMaterial] = useState(editing?.material ?? '')
  const [purchaseDate, setPurchaseDate] = useState(editing?.purchaseDate ?? '')
  const [lastCleaned, setLastCleaned] = useState(editing?.lastCleaned ?? today())
  const [photo, setPhoto] = useState(editing?.photo ?? '')
  const [pdfFile, setPdfFile] = useState<File | null>(null)
  const [pdfName, setPdfName] = useState(editing?.pdfName ?? '')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  async function handlePhoto(file: File | undefined) {
    if (!file) return
    try {
      setPhoto(await compressImage(file, 480))
    } catch {
      setError('사진을 불러오지 못했어요')
    }
  }

  function handlePdf(file: File | undefined) {
    if (!file) return
    if (file.type !== 'application/pdf') {
      setError('PDF 파일만 첨부할 수 있어요')
      return
    }
    if (file.size > MAX_PDF_MB * 1024 * 1024) {
      setError(`PDF는 ${MAX_PDF_MB}MB 이하만 첨부할 수 있어요`)
      return
    }
    setError('')
    setPdfFile(file)
    setPdfName(file.name)
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    // FR-02 입력값 검사
    if (name.trim() === '' || material === '') {
      setError('이름과 소재를 입력해 주세요')
      return
    }
    const id = editing?.id ?? String(Date.now())
    setSaving(true)
    try {
      if (pdfFile) await savePdf(id, pdfFile) // 새로 고른 PDF만 저장
    } catch {
      setSaving(false)
      setError('PDF를 저장하지 못했어요. 다시 시도해 주세요')
      return
    }
    const ok = onSave({
      id,
      name: name.trim(),
      type,
      material,
      purchaseDate,
      lastCleaned: lastCleaned || today(),
      photo: photo || undefined,
      pdfName: pdfName || undefined,
    })
    setSaving(false)
    if (!ok) setError('저장 공간이 부족해요. 사진이 있는 주얼리를 몇 개 지워 주세요')
  }

  return (
    <section className="card form-card">
      <h2>{editing ? '✏️ 주얼리 수정' : '💎 주얼리 등록'}</h2>
      <form onSubmit={handleSubmit} className="form form-grid">
        <div className="form-col">
          <label>
            이름 *
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="예: 진주 귀걸이" />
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
            <input type="date" value={purchaseDate} onChange={(e) => setPurchaseDate(e.target.value)} />
          </label>

          <label>
            마지막 세척일
            <input type="date" value={lastCleaned} onChange={(e) => setLastCleaned(e.target.value)} />
          </label>
        </div>

        <div className="form-col">
          <label>
            📷 주얼리 사진 (선택)
            <input type="file" accept="image/*" onChange={(e) => handlePhoto(e.target.files?.[0])} />
          </label>
          {photo ? (
            <div className="photo-box">
              <img src={photo} alt="선택한 주얼리 사진" />
              <button type="button" className="small" onClick={() => setPhoto('')}>
                사진 지우기
              </button>
            </div>
          ) : (
            <div className="photo-box empty-photo">사진을 고르면 여기에 보여요</div>
          )}

          <label>
            📄 감정서 · 보증서 PDF (선택, {MAX_PDF_MB}MB 이하)
            <input type="file" accept="application/pdf" onChange={(e) => handlePdf(e.target.files?.[0])} />
          </label>
          {pdfName && (
            <p className="pdf-chip">
              📄 {pdfName}
              {!pdfFile && <span className="muted"> · 저장됨</span>}
            </p>
          )}
        </div>

        {error && <p className="notice error full">{error}</p>}

        <div className="buttons full">
          <button type="button" onClick={onCancel}>
            취소
          </button>
          <button type="submit" className="primary" disabled={saving}>
            {saving ? '저장 중...' : '저장'}
          </button>
        </div>
      </form>
    </section>
  )
}
