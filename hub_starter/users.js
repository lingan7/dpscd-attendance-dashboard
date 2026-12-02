// Test users for the Hub page: the same eight people as data/users.csv. Every name is invented.
// Sets one global, HUB_USERS.
// teacher_id links a teacher to section_teachers. school_id is the user's home school.
// A principal may lead more than one school: see HUB_DATA.staff_schools.
window.HUB_USERS = [
  {"upn":"joseph.phillips@northgate.example","display_name":"Joseph Phillips","role":"teacher","teacher_id":"T4282","school_id":"104"},
  {"upn":"anthony.cook@northgate.example","display_name":"Anthony Cook","role":"teacher","teacher_id":"T4951","school_id":"231"},
  {"upn":"peyton.wilson@northgate.example","display_name":"Peyton Wilson","role":"teacher","teacher_id":"T4127","school_id":"117"},
  {"upn":"nora.ellis@northgate.example","display_name":"Nora Ellis","role":"teacher","teacher_id":"T4422","school_id":"104"},
  {"upn":"leah.simmons@northgate.example","display_name":"Leah Simmons","role":"teacher","teacher_id":"T7001","school_id":"104"},
  {"upn":"gregory.okafor@northgate.example","display_name":"Gregory Okafor","role":"principal","school_id":"117"},
  {"upn":"yvonne.castillo@northgate.example","display_name":"Yvonne Castillo","role":"principal","school_id":"231"},
  {"upn":"priya.raman@northgate.example","display_name":"Priya Raman","role":"district_analyst"}
];
