/**
 * CareNote Pro — Beta Registration → Google Sheets bridge
 *
 * One-time setup:
 *   1. Open a new Google Sheet (or use an existing one) and rename Sheet1 to
 *      "Registrations" (or change SHEET_NAME below).
 *   2. Extensions → Apps Script → replace the file contents with this script.
 *   3. Click Deploy → New deployment → Type: Web app.
 *      - Description: "CareNote Pro beta form"
 *      - Execute as: Me
 *      - Who has access: Anyone
 *   4. Copy the deployment URL (ends in /exec).
 *   5. In Vercel → Project Settings → Environment Variables, add:
 *        VITE_SHEETS_URL = <the /exec URL>
 *      Apply it to Production, Preview, and Development. Redeploy.
 *
 * Notes:
 *   - The frontend sends `Content-Type: text/plain` to avoid a CORS preflight,
 *     and `mode: "no-cors"` because Apps Script does not return CORS headers.
 *     We can't read the response, but the row is appended successfully.
 *   - If you change the column order, update HEADERS to match.
 */

const SHEET_NAME = 'Registrations';
const HEADERS = ['Timestamp', 'Name', 'Email', 'Role', 'Organisation', 'Feedback'];

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);
    const sheet = getOrCreateSheet_();
    sheet.appendRow([
      body.timestamp || new Date().toISOString(),
      body.name || '',
      body.email || '',
      body.role || '',
      body.organisation || '',
      body.feedback || '',
    ]);
    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput('CareNote Pro beta endpoint is live. POST JSON to submit.')
    .setMimeType(ContentService.MimeType.TEXT);
}

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  } else if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}
