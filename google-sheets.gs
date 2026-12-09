/**
 * Google Apps Script endpoint for appending wedding RSVP and guestbook submissions.
 * Deploy as a Web App: Execute as Me; access Anyone.
 * The spreadsheet itself stays private. Do not share the spreadsheet publicly.
 */
const SPREADSHEET_ID = 'PASTE_GOOGLE_SPREADSHEET_ID_HERE';

function doPost(e) {
  try {
    const payload = JSON.parse((e && e.parameter && e.parameter.payload) || '{}');
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    if (payload.kind === 'rsvp') {
      const sh = getSheet_(ss, 'RSVPs', ['Received At','Record ID','Guest Name','Phone','Attendance','Guest Count','Message','Pass ID']);
      sh.appendRow([payload.created_at || new Date(), payload.record_id || '', clean_(payload.full_name), clean_(payload.phone), clean_(payload.attendance), Number(payload.guest_count || 0), clean_(payload.message), clean_(payload.pass_id)]);
    } else if (payload.kind === 'wish') {
      const sh = getSheet_(ss, 'Wishes', ['Received At','Record ID','Guest Name','Wish']);
      sh.appendRow([payload.created_at || new Date(), payload.record_id || '', clean_(payload.name), clean_(payload.message)]);
    } else {
      throw new Error('Unknown submission type');
    }
    return ContentService.createTextOutput('OK');
  } catch (err) {
    console.error(err);
    return ContentService.createTextOutput('ERROR');
  }
}
function getSheet_(ss, name, headers) {
  let sh = ss.getSheetByName(name);
  if (!sh) sh = ss.insertSheet(name);
  if (sh.getLastRow() === 0) {
    sh.appendRow(headers);
    sh.setFrozenRows(1);
    sh.getRange(1,1,1,headers.length).setFontWeight('bold');
  }
  return sh;
}
function clean_(v) {
  const value = String(v == null ? '' : v).replace(/[\r\n]+/g, ' ').slice(0, 1000);
  // Prevent guest-entered values from being interpreted as spreadsheet formulas.
  return /^[=+@\-]/.test(value) ? "'" + value : value;
}
