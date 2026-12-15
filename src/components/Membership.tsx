import { PLANS, type PlanId } from '../data'

type Props = {
  plan: PlanId
  count: number // 지금 등록한 주얼리 수
  onChange: (plan: PlanId) => void
}

// 멤버십 — 무료 10칸 / 케어 플러스 30칸 구독 (수익 모델 시연)
export default function Membership({ plan, count, onChange }: Props) {
  const current = PLANS.find((p) => p.id === plan)!
  const percent = Math.min(100, Math.round((count / current.slots) * 100))

  function choose(id: PlanId) {
    if (id === plan) return
    const target = PLANS.find((p) => p.id === id)!
    if (count > target.slots) {
      window.alert(`지금 ${count}개가 등록되어 있어요. ${target.slots}개 이하로 줄인 뒤 바꿀 수 있어요.`)
      return
    }
    const message =
      id === 'free'
        ? '무료 플랜으로 바꿀까요? 등록한 주얼리는 지워지지 않아요.'
        : `${target.name} (${target.price})을 시작할까요?\n※ 발표용 시연이라 실제 결제는 되지 않아요.`
    if (window.confirm(message)) onChange(id)
  }

  return (
    <div className="member-grid">
      <section className="card span-all">
        <h2>👑 내 멤버십</h2>
        <div className="plan-now">
          <strong>{current.name}</strong>
          <span className="muted">{current.price}</span>
        </div>
        <div className="meter" role="img" aria-label={`보관함 ${count}칸 중 ${current.slots}칸 사용`}>
          <div className="meter-fill" style={{ width: `${percent}%` }} />
        </div>
        <p className="muted">
          보관함 {count} / {current.slots}칸 사용 중
        </p>
      </section>

      {PLANS.map((p) => (
        <section key={p.id} className={p.id === plan ? 'card plan active' : 'card plan'}>
          <div className="title-row">
            <h3>{p.name}</h3>
            <span className="price">{p.price}</span>
          </div>
          <ul>
            {p.perks.map((perk) => (
              <li key={perk}>{perk}</li>
            ))}
          </ul>
          <button
            className={p.id === plan ? '' : 'primary'}
            disabled={p.id === plan}
            onClick={() => choose(p.id)}
          >
            {p.id === plan ? '이용 중' : p.id === 'free' ? '무료로 바꾸기' : '시작하기'}
          </button>
        </section>
      ))}

      <p className="source center span-all">
        발표용 시연 화면이에요. 실제 결제는 이루어지지 않으며, 해지해도 데이터는 지워지지 않아요.
      </p>
    </div>
  )
}
