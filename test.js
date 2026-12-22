'use strict';

const fs = require('node:fs');
const read = path => fs.readFileSync(path, 'utf8');
const report = require('./report.js');
let passed = 0;
function equal(actual, expected) {
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    throw Error('Expected ' + JSON.stringify(expected) + ' but got ' + JSON.stringify(actual));
  }
  passed++;
}
function rejects(action, expected) {
  try { action(); } catch (error) {
    if (!expected.test(error.message)) throw error;
    passed++;
    return;
  }
  throw Error('Expected failure: ' + expected);
}

equal(report.rows('\uFEFFa,b\r\n"x,y","a""b"\r\n', 'a,b'), [['x,y', 'a"b']]);
rejects(() => report.rows('a,b\n1', 'a,b'), /field count/);
rejects(() => report.rows('a,b\n1,"bad', 'a,b'), /Malformed/);
equal(report.month(2024, 2, 29), '2024-02');
rejects(() => report.month(2025, 2, 29), /calendar/);

const data = report.summarize(read);
equal([data.total, data.unique, data.table.length - 1], [15354, 15351, 168]);
equal(data.table.slice(1).reduce((sum, row) => sum + row[2], 0), 15351);
const logged = reason => data.log.filter(row => row[3] === reason).map(row => row[2]);
equal(logged('Dropped exact duplicate'), ['aus_6', 'bra_17', 'cnd_28']);
equal(logged('Mapped Inda to India').length, 2193);
equal(logged('Missing city retained'), ['cnd_227']);
equal(logged('Missing population exposure retained'), ['aus_1338']);
equal(data.table[1], ['Australia', '2024-01', 93, '18.84', '235.06', 20]);
equal(report.csv(data.table), read('monthly.csv').replace(/\r\n/g, '\n'));
function modify(change) {
  return report.summarize(path => {
    const input = read(path);
    if (!path.includes('australia')) return input;
    const first = input.split(/\r?\n/)[1].split(',');
    change(first);
    return input.trimEnd() + '\n' + first.join(',');
  });
}
rejects(() => modify(row => { row[4] = '999'; }), /Conflicting ID/);
rejects(() => modify(row => { row[0] = 'new'; row[7] = ''; }), /Invalid metric/);
console.log(passed + ' checks passed.');
