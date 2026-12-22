/**
 * NexGenOrg website — demo request form handler.
 *
 * Bound to the "NexGenOrg website – demo requests" Google Sheet.
 * Deploy as a Web app (Execute as: Me, Who has access: Anyone) and paste
 * the /exec URL into config.js on the website. See README.md in this folder.
 */

var SHEET_NAME = 'Requests';
var HEADERS = ['Received', 'Name', 'Email', 'Company', 'Role', 'Company size', 'Message', 'Consent', 'Page'];
var LIMITS = { name: 100, email: 200, company: 150, role: 100, size: 20, message: 2000, page: 300 };

// Optional: set to your email to get a notification for each request.
var NOTIFY_EMAIL = '';

function doPost(e) {
  var p = (e && e.parameter) || {};

  // Honeypot: real visitors never fill this hidden field.
  if (p.website) return reply_({ ok: true });

  var name = clean_(p.name, LIMITS.name);
  var email = clean_(p.email, LIMITS.email);
  var company = clean_(p.company, LIMITS.company);
  if (!name || !company || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return reply_({ ok: false, error: 'missing or invalid fields' });
  }

  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = sheet_();
    sheet.appendRow([
      new Date(),
      name,
      email,
      company,
      clean_(p.role, LIMITS.role),
      clean_(p.size, LIMITS.size),
      clean_(p.message, LIMITS.message),
      p.consent === 'yes' ? 'yes' : 'no',
      clean_(p.page, LIMITS.page)
    ]);
  } finally {
    lock.releaseLock();
  }

  if (NOTIFY_EMAIL) {
    MailApp.sendEmail(NOTIFY_EMAIL, 'New NexGenOrg demo request: ' + company,
      name + ' <' + email + '>\n' + company + '\n\n' + clean_(p.message, LIMITS.message));
  }

  return reply_({ ok: true });
}

// Lets you open the /exec URL in a browser to check the deployment is live.
function doGet() {
  return reply_({ ok: true, service: 'nexgenorg-demo-requests' });
}

function sheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  }
  return sheet;
}

// Trims, caps length, and stops text being read as a spreadsheet formula.
function clean_(value, max) {
  var s = String(value || '').trim().slice(0, max);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return s;
}

function reply_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
