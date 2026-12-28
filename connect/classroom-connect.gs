/**
 * Classroom Setup: Apps Script backend (v1.0, 2026-12-27)
 * Saves rooms and item bank changes to a Google Sheet so a phone and a computer match.
 *
 * SETUP (once, about 5 minutes)
 * 1. Make a new Google Sheet named "Classroom Setup". Extensions, Apps Script. Paste this whole file as Code.gs.
 *    (Several Google accounts signed in and it won't open? Make a project at script.new and put the sheet's ID in SHEET_ID.)
 * 2. Run setup() once and allow it. It makes the tabs.
 * 3. Deploy, New deployment, Web app. Execute as: Me. Who has access: Anyone. Copy the Web app URL.
 * 4. Put the URL in config.js on GitHub (api: '...'), or paste it in Settings on the site.
 *
 * UPDATING: paste the whole file over Code.gs, then Deploy, Manage deployments, pencil, New version, Deploy.
 * Saved: room names, sizes, items, notes. No student information.
 */
const SHEET_ID = '';
const CHUNK = 45000, PARTS = 14;
const DATA = Array.from({ length: PARTS }, (_, i) => 'Data' + (i + 1));
const TABS = { Rooms: ['Id', 'Owner', 'Name', 'Updated'].concat(DATA), Bank: ['Owner', 'Updated'].concat(DATA) };
function book_() { return SHEET_ID ? SpreadsheetApp.openById(SHEET_ID) : SpreadsheetApp.getActive(); }
function setup() {
  const ss = book_();
  Object.keys(TABS).forEach(n => { const sh = ss.getSheetByName(n) || ss.insertSheet(n); sh.getRange(1, 1, 1, TABS[n].length).setValues([TABS[n]]).setFontWeight('bold'); sh.setFrozenRows(1); });
  const s1 = ss.getSheetByName('Sheet1');
  if (s1 && ss.getSheets().length > 1 && s1.getLastRow() === 0) ss.deleteSheet(s1);
}
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function doGet() { return out_({ ok: true, result: 'Classroom Setup is running.' }); }
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    const req = JSON.parse(e.postData.contents), fns = { pull, saveRoom, deleteRoom, saveBank };
    if (!Object.prototype.hasOwnProperty.call(fns, req.fn)) throw new Error('Unknown request');
    return out_({ ok: true, result: fns[req.fn].apply(null, req.args || []) });
  } catch (err) { return out_({ ok: false, error: String(err && err.message || err) }); }
  finally { try { lock.releaseLock(); } catch (x) {} }
}
function sh_(n) { let sh = book_().getSheetByName(n); if (!sh) { setup(); sh = book_().getSheetByName(n); } return sh; }
function rows_(n) { const sh = sh_(n), l = sh.getLastRow(); return l < 2 ? [] : sh.getRange(2, 1, l - 1, TABS[n].length).getValues().map((v, i) => ({ row: i + 2, v: v })); }
function code_(c) { c = String(c || '').trim(); if (!/^[\w-]{8,60}$/.test(c)) throw new Error('That sync code does not look right.'); return c; }
/* a leading apostrophe keeps Sheets from reading saved text as a formula or number */
function split_(o) { const s = JSON.stringify(o); if (s.length > CHUNK * PARTS) throw new Error('Too big to save. Remove some uploaded photos.'); return DATA.map((_, i) => { const p = s.slice(i * CHUNK, (i + 1) * CHUNK); return p ? "'" + p : ''; }); }
function join_(v, from) { try { return JSON.parse(v.slice(from).join('')); } catch (x) { return null; } }
function safe_(s) { return "'" + String(s || '').slice(0, 200); }
function put_(n, hit, row) { const sh = sh_(n); sh.getRange(hit ? hit.row : Math.max(2, sh.getLastRow() + 1), 1, 1, row.length).setValues([row]); return true; }
function pull(code) {
  code = code_(code);
  const b = rows_('Bank').filter(r => r.v[0] === code)[0];
  return { rooms: rows_('Rooms').filter(r => r.v[1] === code).map(r => join_(r.v, 4)).filter(Boolean), bank: b ? join_(b.v, 2) : null };
}
function saveRoom(code, room) {
  code = code_(code);
  if (!room || !/^[\w-]{4,40}$/.test(room.id)) throw new Error('No room sent.');
  const hit = rows_('Rooms').filter(r => r.v[0] === room.id)[0];
  if (hit && hit.v[1] !== code) throw new Error('That room belongs to someone else.');
  return put_('Rooms', hit, [room.id, code, safe_(room.name), safe_(room.updated)].concat(split_(room)));
}
function deleteRoom(code, id) {
  code = code_(code);
  const hit = rows_('Rooms').filter(r => r.v[0] === id && r.v[1] === code)[0];
  if (hit) sh_('Rooms').deleteRow(hit.row);
  return true;
}
function saveBank(code, bank) { code = code_(code); return put_('Bank', rows_('Bank').filter(r => r.v[0] === code)[0], [code, safe_(bank && bank.updated)].concat(split_(bank || {}))); }
