/*
 * Quotation System - configuration
 * mode:
 *   'google' - web version: data in Google Sheets through Apps Script, sign in with Google
 *   'demo'   - everything stays in this browser (for trying the app, no setup needed)
 */
window.QS_CONFIG = {
  // Leave empty: 'google' when apiUrl is filled in, otherwise 'demo'.
  mode: '',
  // Apps Script web app URL ending in /exec (Deploy > Manage deployments)
  apiUrl: 'https://script.google.com/macros/s/AKfycbwtGu8csXeURNCc0WbxmcAOugan5LyA-i4lJAfFoEzihAI_9vqMhzYCyQFoLEKEVYT3/exec',
  // OAuth 2.0 Web client ID from Google Cloud Console (same value as the GOOGLE_CLIENT_ID script property)
  googleClientId: '773778156351-e1s3j492nqqnbnp24o0eq3ddq97u8mfo.apps.googleusercontent.com',
  appName: 'Cotiza Mexicanos en Toronto',
  // Primary language of this website: 'es' (Spanish) or 'en' (English).
  // Visitors can still switch with the ES / EN toggle on every page; their choice is remembered.
  defaultLanguage: 'es',
  // Let visitors create quotes without an account (saved to the Google Sheet, printed with the
  // directory branding from branding.js). Set to false on sites that should not offer it.
  allowGuest: true,
  // true = registered companies on the free plan also print the directory branding (default: only guests)
  brandFreePlans: false
};
if (!window.QS_CONFIG.mode) window.QS_CONFIG.mode = window.QS_CONFIG.apiUrl ? 'google' : 'demo';
