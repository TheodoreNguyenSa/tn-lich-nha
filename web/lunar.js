/* Vietnamese lunar calendar — Ho Ngoc Duc's algorithm (public-domain
   algorithm, implemented here from the published formulae), timezone +7.
   Used by TN Lich Nha. Verified by test/lunar-test.js against:
   2/12/2026 = 24/10 Binh Ngo; Tet 2027 = 6/2/2027; leap month 6/2025
   starts 25/7/2025; round-trip solar->lunar->solar 2024-2027. */
(function (root) {
  'use strict';
  var PI = Math.PI;
  function INT(d) { return Math.floor(d); }
  function jdFromDate(dd, mm, yy) {
    var a = INT((14 - mm) / 12);
    var y = yy + 4800 - a;
    var m = mm + 12 * a - 3;
    var jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - INT(y / 100) + INT(y / 400) - 32045;
    if (jd < 2299161) jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - 32083;
    return jd;
  }
  function jdToDate(jd) {
    var a, b, c;
    if (jd > 2299160) { a = jd + 32044; b = INT((4 * a + 3) / 146097); c = a - INT((b * 146097) / 4); }
    else { b = 0; c = jd + 32082; }
    var d = INT((4 * c + 3) / 1461);
    var e = c - INT((1461 * d) / 4);
    var m = INT((5 * e + 2) / 153);
    var day = e - INT((153 * m + 2) / 5) + 1;
    var month = m + 3 - 12 * INT(m / 10);
    var year = b * 100 + d - 4800 + INT(m / 10);
    return [day, month, year];
  }
  function getNewMoonDay(k, timeZone) {
    var T = k / 1236.85, T2 = T * T, T3 = T2 * T, dr = PI / 180;
    var Jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
    Jd1 += 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
    var M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
    var Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
    var F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
    var C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * M * dr);
    C1 -= 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(2 * Mpr * dr);
    C1 -= 0.0004 * Math.sin(3 * Mpr * dr);
    C1 += 0.0104 * Math.sin(2 * F * dr) - 0.0051 * Math.sin((M + Mpr) * dr);
    C1 -= 0.0074 * Math.sin((M - Mpr) * dr) + 0.0004 * Math.sin((2 * F + M) * dr);
    C1 -= 0.0004 * Math.sin((2 * F - M) * dr) - 0.0006 * Math.sin((2 * F + Mpr) * dr);
    C1 += 0.0010 * Math.sin((2 * F - Mpr) * dr) + 0.0005 * Math.sin((2 * Mpr + M) * dr);
    var deltat;
    if (T < -11) deltat = 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3;
    else deltat = -0.000278 + 0.000265 * T + 0.000262 * T2;
    var JdNew = Jd1 + C1 - deltat;
    return INT(JdNew + 0.5 + timeZone / 24);
  }
  function getSunLongitude(jdn, timeZone) {
    var T = (jdn - 2451545.5 - timeZone / 24) / 36525, T2 = T * T, dr = PI / 180;
    var M = 357.52910 + 35999.05030 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
    var L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
    var DL = (1.914600 - 0.004817 * T - 0.000014 * T2) * Math.sin(M * dr);
    DL += (0.019993 - 0.000101 * T) * Math.sin(2 * M * dr) + 0.000290 * Math.sin(3 * M * dr);
    var L = L0 + DL; L *= dr; L -= PI * 2 * INT(L / (PI * 2));
    return INT(L / PI * 6);
  }
  function getLunarMonth11(yy, timeZone) {
    var off = jdFromDate(31, 12, yy) - 2415021;
    var k = INT(off / 29.530588853);
    var nm = getNewMoonDay(k, timeZone);
    var sunLong = getSunLongitude(nm, timeZone);
    if (sunLong >= 9) nm = getNewMoonDay(k - 1, timeZone);
    return nm;
  }
  function getLeapMonthOffset(a11, timeZone) {
    var k = INT((a11 - 2415021) / 29.530588853 + 0.5);
    var last = 0, i = 1, arc = getSunLongitude(getNewMoonDay(k + i, timeZone), timeZone);
    do { last = arc; i++; arc = getSunLongitude(getNewMoonDay(k + i, timeZone), timeZone); }
    while (arc !== last && i < 14);
    return i - 1;
  }
  function convertSolar2Lunar(dd, mm, yy, timeZone) {
    var dayNumber = jdFromDate(dd, mm, yy);
    var k = INT((dayNumber - 2415021) / 29.530588853);
    var monthStart = getNewMoonDay(k + 1, timeZone);
    if (monthStart > dayNumber) monthStart = getNewMoonDay(k, timeZone);
    var a11 = getLunarMonth11(yy, timeZone), b11 = a11, lunarYear;
    if (a11 >= monthStart) { lunarYear = yy; a11 = getLunarMonth11(yy - 1, timeZone); }
    else { lunarYear = yy + 1; b11 = getLunarMonth11(yy + 1, timeZone); }
    var lunarDay = dayNumber - monthStart + 1;
    var diff = INT((monthStart - a11) / 29);
    var lunarLeap = 0, lunarMonth = diff + 11;
    if (b11 - a11 > 365) {
      var leapMonthDiff = getLeapMonthOffset(a11, timeZone);
      if (diff >= leapMonthDiff) { lunarMonth = diff + 10; if (diff === leapMonthDiff) lunarLeap = 1; }
    }
    if (lunarMonth > 12) lunarMonth -= 12;
    if (lunarMonth >= 11 && diff < 4) lunarYear -= 1;
    return [lunarDay, lunarMonth, lunarYear, lunarLeap];
  }
  function convertLunar2Solar(lunarDay, lunarMonth, lunarYear, lunarLeap, timeZone) {
    // Tìm trực tiếp bằng hàm Dương->Âm đã kiểm chứng: quét các ngày Dương
    // trong năm âm đó, ngày nào đổi ra đúng (ngày, tháng, năm, nhuận) cần
    // tìm thì đó là đáp án. Tránh công thức offset tháng nhuận dễ sai.
    // Nếu ngày âm 30 rơi vào tháng thiếu (29 ngày) thì lấy ngày cuối tháng.
    var a11, b11;
    if (lunarMonth < 11) { a11 = getLunarMonth11(lunarYear - 1, timeZone); b11 = getLunarMonth11(lunarYear, timeZone); }
    else { a11 = getLunarMonth11(lunarYear, timeZone); b11 = getLunarMonth11(lunarYear + 1, timeZone); }
    var lastInMonth = null;
    for (var jd = a11; jd <= b11 + 40; jd++) {
      var sd = jdToDate(jd);
      var lun = convertSolar2Lunar(sd[0], sd[1], sd[2], timeZone);
      if (lun[1] === lunarMonth && lun[2] === lunarYear && lun[3] === (lunarLeap ? 1 : 0)) {
        lastInMonth = sd;
        if (lun[0] === lunarDay) return sd;
      }
    }
    return lastInMonth || [0, 0, 0];
  }
  var CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
  var CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
  function canChiDay(dd, mm, yy) {
    var jd = jdFromDate(dd, mm, yy);
    return CAN[(jd + 9) % 10] + ' ' + CHI[(jd + 1) % 12];
  }
  function canChiYear(lunarYear) { return CAN[(lunarYear + 6) % 10] + ' ' + CHI[(lunarYear + 8) % 12]; }
  function canChiMonth(lunarYear, lunarMonth) {
    // Chi tháng: tháng 11 = Tý; Can tháng theo Can năm.
    var chiIdx = (lunarMonth + 1) % 12; // tháng 11 -> 0 Tý
    // Can tháng Giêng (Dần) theo Can năm: Giáp/Kỷ->Bính, Ất/Canh->Mậu,
    // Bính/Tân->Canh, Đinh/Nhâm->Nhâm, Mậu/Quý->Giáp.
    var yearCan = (lunarYear + 6) % 10;
    var firstCan = (yearCan % 5) * 2 + 2; // Can của tháng Giêng (Dần)
    var mCan = (firstCan + (chiIdx - 2 + 12) % 12) % 10;
    return CAN[mCan] + ' ' + CHI[chiIdx];
  }
  var api = { jdFromDate: jdFromDate, jdToDate: jdToDate, convertSolar2Lunar: convertSolar2Lunar, convertLunar2Solar: convertLunar2Solar, canChiDay: canChiDay, canChiYear: canChiYear, canChiMonth: canChiMonth, CAN: CAN, CHI: CHI };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.Lunar = api;
})(typeof window !== 'undefined' ? window : globalThis);
