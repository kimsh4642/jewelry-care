// 감정서 · 보증서 PDF 저장소 (브라우저 IndexedDB)
// PDF는 용량이 커서 localStorage 대신 IndexedDB에 따로 저장해요

const DB_NAME = 'jewelry-care'
const STORE = 'pdfs'

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1)
    request.onupgradeneeded = () => request.result.createObjectStore(STORE)
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

// 저장 · 읽기 · 삭제를 한 번에 처리하는 도우미
async function run<T>(mode: IDBTransactionMode, action: (store: IDBObjectStore) => IDBRequest): Promise<T> {
  const db = await openDB()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, mode)
    const request = action(tx.objectStore(STORE))
    tx.oncomplete = () => resolve(request.result as T)
    tx.onerror = () => reject(tx.error)
  })
}

export function savePdf(id: string, file: Blob) {
  return run<void>('readwrite', (store) => store.put(file, id))
}

export function getPdf(id: string) {
  return run<Blob | undefined>('readonly', (store) => store.get(id))
}

export function deletePdf(id: string) {
  return run<void>('readwrite', (store) => store.delete(id))
}

// 저장된 PDF를 새 탭에서 열기
export async function openPdf(id: string) {
  const blob = await getPdf(id)
  if (!blob) {
    window.alert('PDF 파일을 찾지 못했어요. 다시 첨부해 주세요.')
    return
  }
  const url = URL.createObjectURL(blob)
  window.open(url, '_blank')
  setTimeout(() => URL.revokeObjectURL(url), 60_000)
}
