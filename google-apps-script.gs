// MilkBook sync v2 – paste into Extensions > Apps Script of your Google Sheet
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
  const now = new Date().toISOString();
  PropertiesService.getScriptProperties().setProperty('last', now);
  return out({ ok: true, time: now });
}

function doGet(e) {
  const cb = e.parameter.callback;
  if (e.parameter.key !== KEY) return out({ ok: false, error: 'Wrong sync key' }, cb);
  if (e.parameter.action === 'status') {
    return out({ ok: true, last: PropertiesService.getScriptProperties().getProperty('last') || 'never' }, cb);
  }
  const b = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('_backup');
  if (!b || b.getLastRow() === 0) return out({ ok: false, error: 'No backup yet' }, cb);
  const s = b.getRange(1, 1, b.getLastRow(), 1).getValues().map(function (r) { return r[0]; }).join('');
  return out({ ok: true, backup: s }, cb);
}

function out(o, cb) {
  const s = JSON.stringify(o);
  if (cb && /^[A-Za-z0-9_$]+$/.test(cb)) {
    return ContentService.createTextOutput(cb + '(' + s + ')').setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService.createTextOutput(s).setMimeType(ContentService.MimeType.JSON);
}
