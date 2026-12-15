// MilkBook sync – paste into Extensions > Apps Script of a new Google Sheet
const KEY = 'CHANGE-THIS-SECRET';

function doPost(e) {
  const body = JSON.parse(e.postData.contents);
  if (body.key !== KEY) return out({ ok: false, error: 'Wrong sync key' });
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(body.sheets).forEach(function (name) {
    const rows = body.sheets[name];
    const sh = ss.getSheetByName(name) || ss.insertSheet(name);
    sh.clearContents();
    sh.getRange(1, 1, rows.length, rows[0].length).setValues(rows);
    sh.getRange(1, 1, 1, rows[0].length).setFontWeight('bold');
    sh.setFrozenRows(1);
  });
  const b = ss.getSheetByName('_backup') || ss.insertSheet('_backup');
  b.clearContents();
  const s = body.backup, parts = [];
  for (let i = 0; i < s.length; i += 45000) parts.push([s.slice(i, i + 45000)]);
  b.getRange(1, 1, parts.length, 1).setValues(parts);
  if (!b.isSheetHidden()) b.hideSheet();
  return out({ ok: true, time: new Date().toISOString() });
}

function doGet(e) {
  if (e.parameter.key !== KEY) return out({ ok: false, error: 'Wrong sync key' });
  const b = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('_backup');
  if (!b || b.getLastRow() === 0) return out({ ok: false, error: 'No backup yet' });
  const s = b.getRange(1, 1, b.getLastRow(), 1).getValues().map(function (r) { return r[0]; }).join('');
  return out({ ok: true, backup: s });
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
