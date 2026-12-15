// MilkBook sync v3 – paste into Extensions > Apps Script of your Google Sheet
const KEY = 'CHANGE-THIS-SECRET';

function doPost(e) {
  if (!e || !e.postData) return out({ ok: false, error: 'Run testPost in the editor, or sync from the MilkBook app' });
  const props = PropertiesService.getScriptProperties();
  props.setProperty('attempt', new Date().toISOString());
  try {
    const body = JSON.parse(e.postData.contents);
    if (body.key !== KEY) throw new Error('Wrong sync key sent by the app');
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    if (!ss) throw new Error('Script is not attached to a Google Sheet – create it from Extensions > Apps Script inside the sheet');
    Object.keys(body.sheets).forEach(function (name) {
      const rows = body.sheets[name].map(function (r) { return r.map(function (v) { return v === null || v === undefined ? '' : v; }); });
      const width = rows[0].length;
      const sh = ss.getSheetByName(name) || ss.insertSheet(name);
      sh.clearContents();
      sh.getRange(1, 1, rows.length, width).setValues(rows.map(function (r) { while (r.length < width) r.push(''); return r.slice(0, width); }));
      sh.getRange(1, 1, 1, width).setFontWeight('bold');
      sh.setFrozenRows(1);
    });
    const b = ss.getSheetByName('_backup') || ss.insertSheet('_backup');
    b.clearContents();
    const s = body.backup, parts = [];
    for (let i = 0; i < s.length; i += 45000) parts.push([s.slice(i, i + 45000)]);
    b.getRange(1, 1, parts.length, 1).setValues(parts);
    if (!b.isSheetHidden()) b.hideSheet();
    const now = new Date().toISOString();
    props.setProperty('last', now);
    props.deleteProperty('error');
    return out({ ok: true, time: now });
  } catch (err) {
    props.setProperty('error', String(err && err.message ? err.message : err));
    return out({ ok: false, error: String(err && err.message ? err.message : err) });
  }
}

function doGet(e) {
  if (!e) return out({ ok: false, error: 'Sync from the MilkBook app' });
  const cb = e.parameter.callback;
  if (e.parameter.key !== KEY) return out({ ok: false, error: 'Wrong sync key' }, cb);
  const props = PropertiesService.getScriptProperties();
  if (e.parameter.action === 'status') {
    return out({ ok: true, last: props.getProperty('last') || 'never', attempt: props.getProperty('attempt') || 'never', error: props.getProperty('error') || '' }, cb);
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

// Test from the editor: choose testPost and press Run
function testPost() {
  const res = doPost({ postData: { contents: JSON.stringify({ key: KEY, sheets: { 'Customers': [['Customer ID', 'Name'], ['test1', 'Test Customer']] }, backup: '{}' }) } });
  Logger.log(res.getContent());
}
