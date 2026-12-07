/**
 * BaliBhraman: log website enquiries into this Google Sheet.
 * Setup: Extensions → Apps Script → paste this file → Deploy → New deployment →
 * type "Web app", execute as "Me", who has access "Anyone" → Deploy → copy the /exec URL.
 * Put that URL in Vercel as ENQUIRY_WEBHOOK_URL (and the same SECRET as ENQUIRY_WEBHOOK_SECRET).
 */
const SECRET = "change-me-to-a-long-random-string";
const HEADERS = ["Received at", "Name", "WhatsApp", "City", "Travel dates", "Travellers", "Food", "Interests", "Experience", "Message", "Page", "Status"];

function doPost(e) {
  const data = JSON.parse(e.postData.contents || "{}");
  if (data.secret !== SECRET) return ContentService.createTextOutput("forbidden");
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  const clean = (v) => String(v == null ? "" : v).replace(/^[=+\-@]/, "'$&"); // block formula injection
  sheet.appendRow([
    new Date(data.at || Date.now()),
    clean(data.name), clean(data.phone), clean(data.city), clean(data.dates), clean(data.travellers),
    clean(data.food), clean((data.interests || []).join(", ")), clean(data.experience), clean(data.message), clean(data.page), "New",
  ]);
  return ContentService.createTextOutput("ok");
}
