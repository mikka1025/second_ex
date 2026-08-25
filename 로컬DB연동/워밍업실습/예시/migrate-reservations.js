const fs = require('node:fs');
const { DatabaseSync } = require('node:sqlite');

const database = new DatabaseSync('vehicles.db');
database.exec('PRAGMA foreign_keys = ON');
database.exec(fs.readFileSync('schema.sql', 'utf8'));

const oldTableExists = database.prepare(`
  SELECT 1 FROM sqlite_master
  WHERE type = 'table' AND name = 'vehicle_reservations'
`).get();

if (oldTableExists) {
  database.exec(`
    INSERT OR IGNORE INTO reservations
      (vehicle_number, reserver_name, reservation_date, start_time, end_time)
    SELECT vehicle_number, '홍길동',
           substr(reservation_from, 1, 10),
           substr(reservation_from, 12, 5),
           substr(reservation_to, 12, 5)
    FROM vehicle_reservations;

    DROP TRIGGER IF EXISTS prevent_overlapping_vehicle_reservations;
    DROP TRIGGER IF EXISTS prevent_overlapping_vehicle_reservations_on_update;
    DROP TABLE vehicle_reservations;
  `);
}

database.close();
