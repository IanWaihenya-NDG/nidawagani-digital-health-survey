var SPREADSHEET_ID = "1A1ixYPz3g4-kAhzZGjeS6rFxtU_Y8p5PgWJ54B91wTI"; 

// EXPANDED TO 24 COLUMNS to capture "Other Topic" text
var HEADERS = [
  "Timestamp", "Consent", "Age Group", "Ward", "Internet (7d)", "Gender", 
  "Role", "Role (Other)", "Health Background", "Interaction Mode", 
  "Sources Used", "Source (Other)", "Source (Cannot Remember)", 
  "Topics Searched", "Topics Searched (Other)", 
  "Topics Incidental", "Topics Incidental (Other)", 
  "Trust Ratings JSON", "Verification Freq", "Verification Methods", 
  "Verification (Other)", "Actions Taken", "Action (Other)", "No Further Action"
];

function doGet() {
  return HtmlService.createTemplateFromFile('index')
    .evaluate()
    .setTitle('Digital Health Survey')
    .setSandboxMode(HtmlService.SandboxMode.IFRAME)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no');
}

function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

function processForm(formData) {
  try {
    var sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getActiveSheet();
    
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      var headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
      headerRange.setBackground("#285843").setFontColor("#FFFFFF").setFontWeight("bold");
      sheet.setFrozenRows(1);
    }
    
    // EXPLICIT MAPPING: 24 columns
    var rowData = [
      formData.timestamp,           
      formData.consent,             
      formData.age,                 
      formData.ward,                
      formData.internet,            
      formData.gender,              
      formData.role,                
      formData.role_other_text,     
      formData.health_bg,           
      formData.interaction,         
      formData.sources,             
      formData.src_other_text,      
      formData.src_cannot_remember, 
      formData.topics_searched,     
      formData.t1_other_text,       // NEW
      formData.topics_incidental,   
      formData.t2_other_text,       // NEW
      formData.trust,               
      formData.verification_freq,   
      formData.verification_methods,
      formData.v2_other_text,       
      formData.actions_taken,       
      formData.a1_other_text,       
      formData.a1_no_action         
    ];
    
    sheet.appendRow(rowData);
    return "Success";
    
  } catch (e) {
    return "Error: " + e.message;
  }
}
