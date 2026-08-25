-- 차량 정보 관리용 SQLite 스키마
-- 허용 상태: 운행중, 정비중, 운행정지

CREATE TABLE IF NOT EXISTS vehicles (
    vehicle_number TEXT PRIMARY KEY NOT NULL,
    vehicle_name   TEXT NOT NULL,
    vehicle_status TEXT NOT NULL
        CHECK (vehicle_status IN ('운행중', '정비중', '운행정지')),
    created_at     TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at     TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TRIGGER IF NOT EXISTS update_vehicles_updated_at
AFTER UPDATE ON vehicles
FOR EACH ROW
BEGIN
    UPDATE vehicles
    SET updated_at = CURRENT_TIMESTAMP
    WHERE vehicle_number = OLD.vehicle_number;
END;

CREATE TABLE IF NOT EXISTS reservations (
    reservation_number INTEGER PRIMARY KEY AUTOINCREMENT,
    vehicle_number     TEXT NOT NULL,
    reserver_name      TEXT NOT NULL,
    reservation_date   TEXT NOT NULL
        CHECK (reservation_date GLOB '????-??-??'),
    start_time         TEXT NOT NULL
        CHECK (start_time GLOB '??:??' AND start_time >= '00:00' AND start_time <= '23:59'),
    end_time           TEXT NOT NULL
        CHECK (end_time GLOB '??:??' AND end_time >= '00:00' AND end_time <= '23:59'),
    reservation_status TEXT NOT NULL DEFAULT '예약완료',
    created_at         TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (vehicle_number) REFERENCES vehicles(vehicle_number),
    UNIQUE (vehicle_number, reservation_date, start_time, end_time),
    CHECK (start_time < end_time)
);

-- 등록 예시
-- INSERT INTO vehicles (vehicle_number, vehicle_name, vehicle_status)
-- VALUES ('12가3456', '현대 쏘나타', '운행중');
