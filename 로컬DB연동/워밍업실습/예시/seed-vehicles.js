const { DatabaseSync } = require('node:sqlite');

const database = new DatabaseSync('vehicles.db');
const insertVehicle = database.prepare(`
  INSERT OR IGNORE INTO vehicles (vehicle_number, vehicle_name, vehicle_status)
  VALUES (?, ?, ?)
`);

[
  ['12가3456', '현대 쏘나타', '운행중'],
  ['34나5678', '기아 카니발', '정비중'],
  ['56다7890', '현대 포터Ⅱ', '운행정지'],
].forEach((vehicle) => insertVehicle.run(...vehicle));

console.table(database.prepare(`
  SELECT vehicle_number, vehicle_name, vehicle_status
  FROM vehicles
  ORDER BY vehicle_number
`).all());

database.close();
