# 차량 정보 데이터베이스

`vehicles.db`는 SQLite 형식의 로컬 데이터베이스입니다. 차량번호, 차량명, 차량상태를 저장합니다.

## 테이블: `vehicles`

| 컬럼 | 설명 | 규칙 |
| --- | --- | --- |
| `vehicle_number` | 차량번호 | 기본키, 중복 불가 |
| `vehicle_name` | 차량명 | 필수 |
| `vehicle_status` | 차량상태 | `운행중`, `정비중`, `운행정지` 중 하나 |
| `created_at` | 등록 시각 | 자동 입력 |
| `updated_at` | 수정 시각 | 자동 갱신 |

## 사용 예시

```sql
-- 차량 등록
INSERT INTO vehicles (vehicle_number, vehicle_name, vehicle_status)
VALUES ('12가3456', '현대 쏘나타', '운행중');

-- 전체 조회
SELECT vehicle_number, vehicle_name, vehicle_status
FROM vehicles;

-- 상태 변경
UPDATE vehicles
SET vehicle_status = '정비중'
WHERE vehicle_number = '12가3456';
```

새 데이터베이스를 다시 만들 때는 SQLite에서 `schema.sql`을 실행하면 됩니다.

## 차량 예약

`reservations` 테이블은 차량 예약을 저장합니다. 예약번호는 자동 증가하며, 예약 상태의 기본값은 `예약완료`입니다.

```sql
-- 2026년 8월 24일 09:00~11:00 예약
INSERT INTO reservations
    (vehicle_number, reserver_name, reservation_date, start_time, end_time)
VALUES ('12가3456', '홍길동', '2026-08-24', '09:00', '11:00');
```
