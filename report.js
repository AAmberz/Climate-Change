'use strict';

const header = 'Record ID,Date,Country,City,Temperature (°C),Humidity (%),Precipitation (mm),Air Quality Index (AQI),Extreme Weather Events,Climate Classification,Climate_Zone,Biome_Type,Heat_Index,Wind_Speed,Wind_Direction,Season,Population_Exposure,Economic_Impact_Estimate,Infrastructure_Vulnerability_Score';
const countries = ['Australia', 'Brazil', 'Canada', 'Germany', 'India', 'South Africa', 'USA'];

// Small, strict reader for single-line CSV records. Reject malformed input.
function rows(text, header) {
  const lines = text.replace(/^\uFEFF/, '').replace(/[\r\n]+$/, '').split(/\r?\n/);
  if (lines.shift() !== header) throw Error('Unexpected CSV header: expected ' + header);
  if (!lines.length) throw Error('Empty input');
  const width = header.split(',').length;
  return lines.map((line, index) => {
    const cells = [];
    const pattern = /(?:"((?:[^"]|"")*)"|([^",]*)),/y;
    const source = line + ',';
    while (pattern.lastIndex < source.length) {
      const match = pattern.exec(source);
      if (!match) throw Error('Malformed CSV at line ' + (index + 2));
      cells.push(match[1] === undefined ? match[2] : match[1].replace(/""/g, '"'));
    }
    if (cells.length !== width) throw Error('Wrong field count at line ' + (index + 2));
    return cells;
  });
}

function month(year, month, day) {
  const date = new Date(Date.UTC(+year, +month - 1, +day));
  if (date.getUTCFullYear() !== +year || date.getUTCMonth() + 1 !== +month ||
      date.getUTCDate() !== +day) throw Error('Invalid calendar date');
  return date.toISOString().slice(0, 7);
}

function csv(table) {
  function encode(value) {
    const s = String(value);
    return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  return table.map(row => row.map(encode).join(',')).join('\n') + '\n';
}

function summarize(inputs) {
  const records = new Map();
  const groups = new Map();
  const log = [['file', 'line', 'record_id', 'action']];
  let total = 0;
  for (const country of countries) {
    const path = 'Data_csv/' + country.toLowerCase().replace(/ /g, '_') + '_climate_data.csv';
    const data = rows(inputs(path), header);
    for (const [index, row] of data.entries()) {
      total++;
      const [id, date, label, city, temperature, , , aqi, event] = row;
      const note = action => log.push([path, index + 2, id, action]);
      if (!id.trim()) throw Error('Missing ID in ' + path);
      const key = JSON.stringify([path, row]);
      if (records.has(id)) {
        if (records.get(id) !== key) throw Error('Conflicting ID: ' + id);
        note('Dropped exact duplicate');
        continue;
      }
      records.set(id, key);
      if (label === 'Inda' && country === 'India') note('Mapped Inda to India');
      else if (label !== country) throw Error('Unexpected country for ' + id);
      if (!city.trim()) note('Missing city retained');
      else if (city !== city.trim()) note('City has surrounding whitespace');
      if (!row[16].trim()) note('Missing population exposure retained');
      if (!/^\d{1,2}\/\d{1,2}\/\d{4}$/.test(date)) throw Error('Bad date: ' + id);
      const [m, d, y] = date.split('/');
      const period = month(y, m, d);
      if (!/^-?\d+(\.\d+)?$/.test(temperature) || !/^\d+$/.test(aqi) ||
          !event.trim()) throw Error('Invalid metric: ' + id);
      const group = country + '/' + period;
      if (!groups.has(group)) groups.set(group, {country, period, n: 0, temp: 0, air: 0, events: 0});
      const g = groups.get(group);
      g.n++;
      g.temp += Number(temperature);
      g.air += Number(aqi);
      if (event.trim() !== 'None') g.events++;
    }
  }
  const table = [['country', 'month', 'observations', 'mean_temp_c', 'mean_aqi', 'event_rows']];
  for (const key of [...groups.keys()].sort()) {
    const g = groups.get(key);
    table.push([g.country, g.period, g.n, (g.temp / g.n).toFixed(2),
      (g.air / g.n).toFixed(2), g.events]);
  }
  return {total, unique: records.size, table, log};
}

module.exports = {summarize, rows, month, csv, header};
if (require.main === module) {
  const fs = require('node:fs');
  const report = summarize(path => fs.readFileSync(path, 'utf8'));
  fs.mkdirSync('reports', {recursive: true});
  fs.writeFileSync('reports/monthly.csv', csv(report.table));
  fs.writeFileSync('reports/audit.csv', csv(report.log));
  console.log(report.total + ' source rows, ' + report.unique + ' retained.');
}
