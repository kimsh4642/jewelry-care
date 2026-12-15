import { useState } from 'react'

type Props = {
  onGo: (page: 'member' | 'reviews') => void
}

const won = (n: number) => Math.round(n).toLocaleString('ko-KR') + '원'

// 사업성 — 시장 기회 · 수익 모델 · 성장 구조 · 수익 시뮬레이터 · 로드맵
export default function Business({ onGo }: Props) {
  // 수익 시뮬레이터 (모든 값은 가정, 발표 중에 직접 바꿔볼 수 있어요)
  const [members, setMembers] = useState(10000)
  const [conversion, setConversion] = useState(5) // 유료 전환율 %
  const [yearly, setYearly] = useState(30) // 유료 회원 중 연간 결제 비율 %
  const [adPerUser, setAdPerUser] = useState(10) // 무료 회원 1명당 월 광고 수익 (원)

  const paid = Math.round((members * conversion) / 100)
  const free = members - paid
  // 월간 1,200원, 연간 12,000원(= 월 1,000원꼴)
  const subscription = paid * ((1 - yearly / 100) * 1200 + (yearly / 100) * 1000)
  const ads = free * adPerUser
  const monthly = subscription + ads

  return (
    <div className="page-stack">
      <section className="card pitch">
        <p className="eyebrow">BUSINESS</p>
        <h2 className="pitch-title">
          보석감정사가 만든 <span className="gold">데일리 주얼리 관리 · 구독 서비스</span>
        </h2>
        <div className="pitch-row">
          <div>
            <span className="label">누가</span>
            <p>데일리 주얼리를 여러 개 가진 20대</p>
          </div>
          <div>
            <span className="label">어떤 불편함을</span>
            <p>소재마다 다른 관리법과 세척 시기</p>
          </div>
          <div>
            <span className="label">어떻게</span>
            <p>소재만 고르면 세척일과 관리법을 알려줘요</p>
          </div>
        </div>
      </section>

      {/* 시장 기회 */}
      <section className="card">
        <h2>📈 시장 기회</h2>
        <div className="stat-row">
          <div className="stat">
            <span className="big">4.9조 원</span>
            <strong>국내 일반 주얼리 시장</strong>
            <span className="muted">코로나19 이전보다 커진 규모</span>
          </div>
          <div className="stat">
            <span className="big">20~40대</span>
            <strong>주 소비층</strong>
            <span className="muted">예물보다 패션 주얼리가 소비의 중심</span>
          </div>
          <div className="stat">
            <span className="big">391%↑</span>
            <strong>20대 옥반지 거래액</strong>
            <span className="muted">금값 상승 후 부담 없는 소재로 이동 (2026년 1월 대비 7월)</span>
          </div>
        </div>
        <p className="insight">
          💡 저렴한 데일리 주얼리를 여러 개 가진 젊은 소비자가 늘수록, 소재별 관리 수요도 함께 커져요.
        </p>
        <p className="source">
          출처: 월곡주얼리산업진흥재단 리포트(정지은 · 고승근, 2024 재인용), 지그재그 세대별 거래액
          분석(경향신문, 2026.7.29)
        </p>
      </section>

      {/* 경쟁 서비스 */}
      <section className="card">
        <h2>⚔️ 경쟁 서비스와 차별점</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>서비스</th>
                <th>대상</th>
                <th>관리 시기 안내</th>
                <th>한국어 · 국내 사용</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Kavira, MyJewelCache</td>
                <td>고가 컬렉터</td>
                <td>있음 또는 약함</td>
                <td>불가 (영어, 국내 앱스토어 없음)</td>
              </tr>
              <tr>
                <td>젬프로(GemPro)</td>
                <td>매장 사업자</td>
                <td>없음</td>
                <td>가능, 개인은 사용 불가</td>
              </tr>
              <tr>
                <td>블로그 · 메모 앱</td>
                <td>누구나</td>
                <td>없음 (직접 검색)</td>
                <td>가능</td>
              </tr>
              <tr className="me">
                <td>💎 쥬얼리 케어</td>
                <td>20대 개인 소비자</td>
                <td>소재별 자동 계산</td>
                <td>가능, 보석감정사 검수</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="insight">🛡️ 소재별 관리 기준은 보석 전문 지식이 있어야 정리할 수 있어 쉽게 따라 하기 어려워요.</p>
      </section>

      {/* 수익 모델 */}
      <section className="card">
        <h2>💰 수익 모델</h2>
        <div className="three">
          <div className="model on">
            <span className="label">① 구독 · 핵심</span>
            <h3>케어 플러스</h3>
            <span className="big">월 1,200원</span>
            <ul>
              <li>연 12,000원 (2개월 할인)</li>
              <li>보관함 10칸 → 30칸</li>
              <li>광고 없이 보기</li>
            </ul>
          </div>
          <div className="model">
            <span className="label">② 광고 · 제휴</span>
            <h3>세척용품 광고</h3>
            <span className="big">무료 회원</span>
            <ul>
              <li>케어 가이드 속 소재별 광고</li>
              <li>관리법을 보는 순간 노출</li>
              <li>세척용품 · 보관함 브랜드</li>
            </ul>
          </div>
          <div className="model">
            <span className="label">③ 확장</span>
            <h3>쇼핑 · 업계 연계</h3>
            <span className="big">장기 계획</span>
            <ul>
              <li>위시리스트 → 쇼핑몰 제휴 수수료</li>
              <li>주얼리샵 · 수리점 연계</li>
              <li>골드바 · 금 자산 관리</li>
            </ul>
          </div>
        </div>
        <button className="primary" onClick={() => onGo('member')}>
          👑 멤버십 플랜 보기
        </button>
      </section>

      {/* 성장 구조 */}
      <section className="card">
        <h2>🔁 성장 구조</h2>
        <div className="funnel">
          <div>
            <span className="label">STEP 1</span>
            <h3>무료로 시작</h3>
            <p className="muted">관리 가이드 · 세척 알림 · 날씨 주의로 매일 쓰는 습관</p>
          </div>
          <span className="arrow">→</span>
          <div>
            <span className="label">STEP 2</span>
            <h3>보관함이 참</h3>
            <p className="muted">주얼리를 계속 등록하다 10칸에 도달</p>
          </div>
          <span className="arrow">→</span>
          <div className="on">
            <span className="label">STEP 3</span>
            <h3>케어 플러스 구독</h3>
            <p className="muted">가치를 느낀 순간 월 1,200원으로 20칸 추가</p>
          </div>
        </div>
      </section>

      {/* 수익 시뮬레이터 */}
      <section className="card">
        <h2>🧮 수익 시뮬레이터</h2>
        <p className="muted">모든 값은 가정이에요. 숫자를 바꾸면 예상 매출이 바로 계산돼요.</p>
        <div className="sim">
          <div className="sim-inputs">
            <label>
              전체 회원 수 <b>{members.toLocaleString('ko-KR')}명</b>
              <input type="range" min={1000} max={100000} step={1000} value={members} onChange={(e) => setMembers(Number(e.target.value))} />
            </label>
            <label>
              유료 전환율 <b>{conversion}%</b>
              <input type="range" min={1} max={20} step={1} value={conversion} onChange={(e) => setConversion(Number(e.target.value))} />
            </label>
            <label>
              연간 결제 비율 <b>{yearly}%</b>
              <input type="range" min={0} max={100} step={10} value={yearly} onChange={(e) => setYearly(Number(e.target.value))} />
            </label>
            <label>
              무료 회원 1명당 월 광고 수익 <b>{adPerUser}원</b>
              <input type="range" min={0} max={50} step={5} value={adPerUser} onChange={(e) => setAdPerUser(Number(e.target.value))} />
            </label>
          </div>
          <div className="sim-result">
            <div>
              <span className="muted">유료 회원</span>
              <strong>{paid.toLocaleString('ko-KR')}명</strong>
            </div>
            <div>
              <span className="muted">월 구독 매출</span>
              <strong>{won(subscription)}</strong>
            </div>
            <div>
              <span className="muted">월 광고 매출</span>
              <strong>{won(ads)}</strong>
            </div>
            <div className="total">
              <span>예상 월 매출</span>
              <strong>{won(monthly)}</strong>
              <span className="muted">연 {won(monthly * 12)}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 사용자 반응 */}
      <section className="card">
        <h2>💬 첫 사용자 반응</h2>
        <div className="stat-row">
          <div className="stat">
            <span className="big">3 / 3명</span>
            <strong>사용 · 추천 의향</strong>
            <span className="muted">가족 3명 사용 인터뷰</span>
          </div>
          <div className="stat">
            <span className="big">“싸다”</span>
            <strong>월 1,200원 가격 반응</strong>
            <span className="muted">요즘 물가에 써 볼 만한 가격</span>
          </div>
          <div className="stat">
            <span className="big">+2</span>
            <strong>새로 발견한 고객층</strong>
            <span className="muted">주얼리 업계 종사자, 골드바 · 자산 관리</span>
          </div>
        </div>
        <button onClick={() => onGo('reviews')}>⭐ 리뷰 전체 보기</button>
      </section>

      {/* 로드맵 */}
      <section className="card">
        <h2>🗺️ 사업화 로드맵</h2>
        <div className="roadmap">
          <div className="on">
            <span className="label">1단계 · 지금</span>
            <h3>MVP 검증</h3>
            <p className="muted">배포 완료, 가족 인터뷰, Waitlist 설문으로 가격 확정</p>
          </div>
          <div>
            <span className="label">2단계</span>
            <h3>계정과 결제</h3>
            <p className="muted">회원가입 · 로그인, 여러 기기 동기화, 실제 구독 결제</p>
          </div>
          <div>
            <span className="label">3단계</span>
            <h3>기능 확장</h3>
            <p className="muted">골드바 · 금 자산 관리, 영어 버전, 착용 기록</p>
          </div>
          <div>
            <span className="label">4단계</span>
            <h3>앱 출시 · 제휴</h3>
            <p className="muted">앱스토어 출시, 세척용품 · 주얼리 업계 제휴, 추천 이벤트</p>
          </div>
        </div>
      </section>
    </div>
  )
}
