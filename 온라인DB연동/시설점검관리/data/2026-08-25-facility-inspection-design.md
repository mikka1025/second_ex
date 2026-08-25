# 공공시설 점검 관리 시스템 — 설계 문서

## 1. 배경 및 목적

시설 담당 공무원이 엑셀 없이 공공시설 점검 결과를 기록·조회하는 웹앱을 만든다.
현재 문제: 점검 누락과 이력 관리가 엑셀로만 이루어져 추적이 어렵다.

## 2. 사용자

각 부서의 시설 담당자. 점검 주기마다 접속해서 점검 결과를 등록하고, 필요할 때
전체 현황을 조회한다. 로그인/권한 관리는 구현하지 않는다 — 내부망/배포 URL을
관계자에게만 공유하는 수준의 보안으로 충분하다고 판단.

## 3. 범위

### 반드시 되어야 하는 것
- 시설 등록 (화면에서 직접 하나씩 입력)
- 시설 목록 조회 (부서/시설유형별 필터)
- 점검 결과 등록 (점검일, 결과, 조치필요 여부, 점검내용)
- 기존 점검 기록을 "조치완료"로 수정
- 미점검/조치필요 시설 확인 (자동 판단 없이 최근 점검일·상태를 보여주기만 함)
- 현황 대시보드

### 하지 않는 것
- 로그인·권한 관리
- 결재·승인 라인
- 문자·메일 알림
- "미점검"에 대한 자동 판정 로직(점검 주기 기반 알림 등) — 최근 점검일만 노출

## 4. 기술 스택

- **DB/백엔드**: Supabase (PostgreSQL + 자동 REST API)
- **프론트엔드**: 순수 HTML/CSS/JS (프레임워크 없음), 브라우저에서 `@supabase/supabase-js`를
  CDN으로 로드하여 Supabase에 직접 쿼리 (anon key 사용)
- **배포**: Vercel (정적 사이트 호스팅)
- 별도 서버(API 라우트, Node 백엔드 등) 없음 — Supabase가 DB+API 역할을 전담

### 보안/RLS
로그인이 없으므로 `facilities`, `inspections` 테이블 모두 RLS를 활성화하되
익명(anon) 역할에 대해 SELECT/INSERT/UPDATE를 전부 허용하는 정책을 둔다.
URL 자체를 비공개로 취급하는 것으로 접근을 제한한다.

## 5. 데이터 모델

### `facilities` (시설)
| 컬럼 | 타입 | 설명 |
|---|---|---|
| id | uuid, PK, default `gen_random_uuid()` | |
| name | text, not null | 시설명 |
| department | text, not null | 담당 부서 |
| facility_type | text, not null | 시설유형 |
| created_at | timestamptz, default `now()` | |

### `inspections` (점검 기록)
| 컬럼 | 타입 | 설명 |
|---|---|---|
| id | uuid, PK, default `gen_random_uuid()` | |
| facility_id | uuid, FK → facilities.id, not null | |
| inspected_at | date, not null | 점검일 |
| result | text, not null | 점검 결과 (자유 텍스트, 예: 양호/불량) |
| action_needed | boolean, default false | 조치필요 여부 |
| action_completed | boolean, default false | 조치완료 여부 (조치필요=true일 때만 의미 있음) |
| notes | text | 점검내용 |
| created_at | timestamptz, default `now()` | |

**시설의 "현재 상태"** = 해당 facility_id로 `inspected_at` 기준 가장 최근인
inspections 레코드. 별도 상태 컬럼을 facilities에 두지 않고 조회 시점에
최신 레코드를 조인해서 계산한다 (이력 전체를 보존하기 위함).

## 6. 화면 구성

라우팅 없이 4개의 정적 HTML 페이지 + 상단 공통 네비게이션.

### 6.1 시설 목록 (`index.html`)
- 부서/시설유형 드롭다운 필터
- 시설 등록 폼 (이름/부서/유형 입력 → 저장)
- 목록 테이블: 시설명, 부서, 유형, 최근 점검일, 최근 점검결과, 조치필요 여부
- 각 행에 "점검 등록" 링크 → `inspect.html?facility_id=...`

### 6.2 점검 등록 (`inspect.html`)
- URL 쿼리로 넘어온 시설이 있으면 미리 선택, 없으면 드롭다운으로 시설 선택
- 점검일(date input, 기본값 오늘), 결과, 조치필요 체크박스, 점검내용(textarea)
- 저장 시 `inspections`에 INSERT

### 6.3 점검 기록 관리 (`records.html`)
- 전체 점검 기록 목록 (최신순), 시설명/부서 필터
- 조치필요=true & 조치완료=false 인 행에 "조치완료 처리" 버튼 → UPDATE
- 기록 삭제는 지원하지 않음 (이력 보존)

### 6.4 대시보드 (`dashboard.html`)
- 요약 카드: 전체 시설 수, 조치필요 시설 수(최신 기록 기준), 최근 30일 내 점검된 시설 수
- 부서/유형별 필터가 적용되는 시설별 현황 테이블 (최근 점검일 오름차순 정렬 → 오래된 것이 위로)

## 7. 파일 구조

```
/index.html
/inspect.html
/records.html
/dashboard.html
/css/style.css
/js/supabaseClient.js   # Supabase URL/anon key 초기화, 공통 export
/js/facilities.js       # index.html 로직
/js/inspect.js          # inspect.html 로직
/js/records.js          # records.html 로직
/js/dashboard.js        # dashboard.html 로직
```

Supabase URL/anon key는 공개 anon key이므로 클라이언트 JS에 직접 넣어도
보안상 큰 문제는 없다 (RLS가 실제 접근 제어를 담당). 별도 `.env` 처리는
정적 사이트 특성상 생략한다.

## 8. 에러 처리

- 모든 Supabase 호출은 `{ data, error }` 구조 분해 후 `error` 존재 시
  화면 상단에 간단한 에러 메시지 표시 (alert 또는 인라인 배너)
- 필수 입력값 누락은 HTML5 `required` 속성으로 1차 방어

## 9. 테스트 방침

자동화된 테스트 프레임워크는 두지 않는다 (정적 페이지 + 소규모 CRUD 특성상
과함). 대신 각 기능 구현 후 브라우저에서 실제 시나리오를 수동으로 검증한다:
시설 등록 → 점검 등록 → 대시보드 반영 → 조치완료 처리 → 목록 갱신.

## 10. 배포

Vercel에 정적 사이트로 배포 (`vercel.json` 불필요, 루트 HTML 파일 그대로 서빙).
Supabase 프로젝트는 별도로 생성하고 SQL Editor에서 6절의 테이블을 생성한 뒤
RLS 정책을 적용한다.
