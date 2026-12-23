/**
 * Google Apps Script - Portal Redirect Page
 * Serves Index.html containing the React + Tailwind redirect button.
 */
function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Workspace Portal')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}
