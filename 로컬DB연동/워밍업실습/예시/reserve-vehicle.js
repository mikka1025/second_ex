const { DatabaseSync } = require('node:sqlite');

const database = new DatabaseSync('vehicles.db');
database.exec('PRAGMA foreign_keys = ON');

const reservation = {
  vehicleNumber: '12가3456',
  reserverName: '홍길동',
  date: '2026-08-24',
  startTime: '09:00',
  endTime: '11:00',
};

database.prepare(`
  INSERT OR IGNORE INTO reservations
    (vehicle_number, reserver_name, reservation_date, start_time, end_time)
  VALUES (?, ?, ?, ?, ?)
`).run(
  reservation.vehicleNumber,
  reservation.reserverName,
  reservation.date,
  reservation.startTime,
  reservation.endTime,
);

console.table(database.prepare(`
  SELECT r.reservation_number, v.vehicle_number, v.vehicle_name,
         r.reserver_name, r.reservation_date, r.start_time, r.end_time,
         r.reservation_status
  FROM reservations AS r
  JOIN vehicles AS v ON v.vehicle_number = r.vehicle_number
  ORDER BY r.reservation_date, r.start_time
`).all());

database.close();
