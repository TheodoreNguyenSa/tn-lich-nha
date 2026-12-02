// Independent lunar-algorithm checks for TN Lich Nha.
// Run: node test/lunar-test.js   (exit 1 on any failure)
const L = require('../web/lunar.js');
const TZ = 7;
let fails = 0;
function eq(name, got, want) {
  const g = JSON.stringify(got), w = JSON.stringify(want);
  if (g === w) console.log('PASS', name, '=', g);
  else { console.log('FAIL', name, 'got', g, 'want', w); fails++; }
}
// Verified anchors (multiple independent sources, 2/12/2026)
eq('2/12/2026 solar -> lunar', L.convertSolar2Lunar(2, 12, 2026, TZ), [24, 10, 2026, 0]);
eq('9/11/2026 -> 1/10 lunar', L.convertSolar2Lunar(9, 11, 2026, TZ), [1, 10, 2026, 0]);
eq('9/12/2026 -> 1/11 lunar', L.convertSolar2Lunar(9, 12, 2026, TZ), [1, 11, 2026, 0]);
eq('23/12/2026 -> 15/11 Ram', L.convertSolar2Lunar(23, 12, 2026, TZ), [15, 11, 2026, 0]);
eq('8/1/2027 -> 1/12 lunar (Chap)', L.convertSolar2Lunar(8, 1, 2027, TZ), [1, 12, 2026, 0]);
eq('Tet 2027: 6/2/2027 -> 1/1 Dinh Mui', L.convertSolar2Lunar(6, 2, 2027, TZ), [1, 1, 2027, 0]);
eq('Tet 2026: 17/2/2026 -> 1/1', L.convertSolar2Lunar(17, 2, 2026, TZ), [1, 1, 2026, 0]);
eq('Trung Thu 2026: 25/9/2026 -> 15/8', L.convertSolar2Lunar(25, 9, 2026, TZ), [15, 8, 2026, 0]);
eq('leap month 6/2025 starts 25/7/2025', L.convertSolar2Lunar(25, 7, 2025, TZ), [1, 6, 2025, 1]);
eq('24/7/2025 -> 30/6 (thang thuong)', L.convertSolar2Lunar(24, 7, 2025, TZ), [30, 6, 2025, 0]);
// Lunar -> solar
eq('lunar 1/1/2027 -> 6/2/2027', L.convertLunar2Solar(1, 1, 2027, 0, TZ), [6, 2, 2027]);
eq('lunar 15/1/2027 -> 20/2/2027', L.convertLunar2Solar(15, 1, 2027, 0, TZ), [20, 2, 2027]);
eq('lunar 24/10/2026 -> 2/12/2026', L.convertLunar2Solar(24, 10, 2026, 0, TZ), [2, 12, 2026]);
eq('lunar leap 1/6/2025 -> 25/7/2025', L.convertLunar2Solar(1, 6, 2025, 1, TZ), [25, 7, 2025]);
// Can Chi
eq('can chi ngay 2/12/2026', L.canChiDay(2, 12, 2026), 'Canh Tuất');
eq('can chi nam am 2026', L.canChiYear(2026), 'Bính Ngọ');
eq('can chi thang 10/2026', L.canChiMonth(2026, 10), 'Kỷ Hợi');
eq('can chi nam am 2027', L.canChiYear(2027), 'Đinh Mùi');
// Round-trip solar -> lunar -> solar, every day 2024-01-01 .. 2027-12-31
let n = 0;
for (let y = 2024; y <= 2027; y++) for (let m = 1; m <= 12; m++) {
  const dim = new Date(Date.UTC(y, m, 0)).getUTCDate();
  for (let d = 1; d <= dim; d++) {
    const lun = L.convertSolar2Lunar(d, m, y, TZ);
    const back = L.convertLunar2Solar(lun[0], lun[1], lun[2], lun[3], TZ);
    n++;
    if (JSON.stringify(back) !== JSON.stringify([d, m, y])) {
      console.log('FAIL round-trip', d, m, y, '->', lun, '->', back); fails++;
      if (fails > 10) { console.log('too many failures'); process.exit(1); }
    }
  }
}
console.log('round-trip days checked:', n);
console.log(fails === 0 ? 'ALL LUNAR TESTS PASS' : fails + ' FAILURES');
process.exit(fails === 0 ? 0 : 1);
