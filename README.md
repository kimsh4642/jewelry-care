# 쥬얼리 케어 (Jewelry Care)

비즈니스 프로그래밍 Term Project — 김시현 (20261315)

소재만 고르면 다음 세척일을 계산해 주고, 오늘 날씨에 맞춰 착용 주의를 알려주는 데일리 주얼리 관리 웹앱입니다.
보석감정사가 소재별 관리법을 직접 정리했고, 무료 10칸 + 구독(케어 플러스) 모델로 수익을 냅니다.

## 화면 (하단 탭 5개)

| 화면 | 기능 | 요구사항 ID |
|---|---|---|
| 홈 | 세척할 때 된 주얼리, 세척 완료 버튼 | FR-09, FR-10 |
| 홈 | 오늘의 주얼리 날씨 (지역 선택, 습도·강수 확률, 착용 주의, 오류 시 다시 시도) | FR-12 ~ FR-15 |
| 홈 | 다가오는 공휴일 D-day, 직구 원화 계산기 | 추가 |
| 내 주얼리 | 카드 목록, 소재 필터, 빈 목록 안내, 수정·삭제, 다음 세척일, 보관함 칸 수 | FR-01 ~ FR-08 |
| 위시리스트 | 사고 싶은 주얼리를 사진·브랜드·가격과 함께 저장 (무료·무제한) | 추가 |
| 케어 가이드 | 소재별 세척법·보관법·주의사항, 탄생석 가이드, 광고 영역(무료 플랜) | FR-11, FR-20 |
| 멤버십 | 무료 10칸 / 케어 플러스 월 1,200원·연 12,000원 30칸 (시연용, 실제 결제 없음) | 수익 모델 |

## 수익 모델

- 무료: 주얼리 10칸, 위시리스트 무제한, 케어 가이드 내 세척용품 광고 노출
- 케어 플러스: 월 1,200원 또는 연 12,000원, 30칸, 광고 없음
- 10칸이 다 차면 등록 시 멤버십 안내가 나타남
- 해지해도 데이터는 지우지 않음

## 기술 스택

- React + TypeScript (Vite)
- localStorage (키: `jewelryBox`, `selectedRegion`, `wishlist`, `plan`)
- 공개 API 4개 (모두 인증키 불필요): Open-Meteo, Nager.Date, Frankfurter, 위키백과
- GitHub + Netlify 자동 배포

## 실행 방법

```bash
npm install
npm run dev
```

## 폴더 구조

```
src/
  App.tsx              화면 전환, 주얼리 목록·멤버십 관리
  data.ts              세척 주기·관리 가이드·탄생석·지역 좌표·멤버십 플랜 (상수 데이터)
  utils.ts             localStorage 저장, 날짜 계산, 사진 압축
  components/
    Home.tsx           홈 (세척할 주얼리)
    Weather.tsx        오늘의 주얼리 날씨 (Open-Meteo)
    Holiday.tsx        다가오는 공휴일 (Nager.Date)
    Exchange.tsx       직구 원화 계산기 (Frankfurter)
    JewelryList.tsx    내 주얼리 목록
    JewelryForm.tsx    등록·수정 폼
    Wishlist.tsx       위시리스트
    Guide.tsx          케어 가이드 + 광고 영역
    Birthstone.tsx     탄생석 가이드 (위키백과)
    Membership.tsx     멤버십 (구독 플랜)
```
