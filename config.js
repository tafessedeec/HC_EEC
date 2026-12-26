// Set by the supervisor. Leave serverUrl empty only for testing: the app is then NOT protected.
window.PROJECT_CONFIG = {
  serverUrl: 'https://tafessedeec.github.io/IR_EEC/',            // paste the Apps Script web app URL (ends with /exec)
  projectName: 'RV-3A_EEC',
  organisation: 'EEC',
  countryCode: 'ET',
  regionCodes: ['AA','AF','AM','BE','CE','DD','GA','HA','OR','SI','SO','SE','SW','TI'],   // shown as a drop-down with the region names
  projectCode: 'RV-3A',
  graceDays: 14             // days an enumerator can work offline before the code is checked again
};
