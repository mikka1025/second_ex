const { DatabaseSync } = require('node:sqlite');

const database = new DatabaseSync('vehicles.db');
database.exec('PRAGMA foreign_keys = ON');
const insertReservation = database.prepare(`
  INSERT OR IGNORE INTO reservations
    (vehicle_number, reserver_name, reservation_date, start_time, end_time)
  VALUES (?, ?, ?, ?, ?)
`);

[
  ['12가3456', '홍길동', '2026-08-24', '09:00', '11:00'],
  ['34나5678', '김민지', '2026-08-25', '13:00', '15:00'],
  ['56다7890', '이준호', '2026-08-26', '10:30', '12:00'],
].forEach((reservation) => insertReservation.run(...reservation));

console.table(database.prepare(`
  SELECT reservation_number, vehicle_number, reserver_name,
         reservation_date, start_time, end_time, reservation_status
  FROM reservations
  ORDER BY reservation_number
`).all());

database.close();
