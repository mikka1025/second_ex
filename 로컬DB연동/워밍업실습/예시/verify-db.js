const { DatabaseSync } = require('node:sqlite');

const database = new DatabaseSync('vehicles.db', { readOnly: true });
const columns = database.prepare('PRAGMA table_info(vehicles)').all();

console.log('vehicles 테이블이 준비되었습니다.');
console.table(columns.map(({ name, type, pk, notnull }) => ({
  column: name,
  type,
  required: Boolean(notnull),
  primaryKey: Boolean(pk),
})));

database.close();
