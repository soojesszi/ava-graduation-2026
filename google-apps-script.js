/**
 * Ava Zuniga Graduation Website — Google Sheets Receiver
 *
 * Setup:
 * 1. Create a Google Sheet named "Ava Graduation 2026".
 * 2. Rename Sheet1 to "Submissions".
 * 3. Go to Extensions > Apps Script.
 * 4. Paste this entire file.
 * 5. Click Deploy > New deployment.
 * 6. Type: Web app.
 * 7. Execute as: Me.
 * 8. Who has access: Anyone.
 * 9. Copy the Web App URL and paste it into index.html:
 *    window.AVA_SITE_CONFIG.googleScriptUrl = "YOUR_URL_HERE";
 */

function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Submissions")
    || SpreadsheetApp.getActiveSpreadsheet().insertSheet("Submissions");

  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "Timestamp",
      "Type",
      "Name",
      "Song 1",
      "Artist 1",
      "Song 2",
      "Artist 2",
      "Song 3",
      "Artist 3",
      "Song 4",
      "Artist 4",
      "Song 5",
      "Artist 5",
      "Message"
    ]);
  }

  const data = JSON.parse(e.postData.contents);

  sheet.appendRow([
    new Date(),
    data.type || "",
    data.name || "",
    data.song1 || "",
    data.artist1 || "",
    data.song2 || "",
    data.artist2 || "",
    data.song3 || "",
    data.artist3 || "",
    data.song4 || "",
    data.artist4 || "",
    data.song5 || "",
    data.artist5 || "",
    data.message || ""
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ result: "success" }))
    .setMimeType(ContentService.MimeType.JSON);
}
