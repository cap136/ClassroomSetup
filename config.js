/* =====================================================================
   CLASSROOM SETUP: SETTINGS FOR THIS COPY
   api:    your Classroom Setup Apps Script web app link (connect/classroom-connect.gs, Deploy, Web app).
           Leave '' and the site still works: rooms save in this browser only.
   reader: free service that reads a product page so the site can pull its size and picture.
   stores: school furniture stores the "Search stores" box looks through (each must be a Shopify store).
   ===================================================================== */
window.CS_CONFIG = {
  api: '',
  reader: 'https://r.jina.ai/',
  stores: [
    {name:'School Outlet', host:'www.schooloutlet.com'},
    {name:'Flash Furniture', host:'www.flashfurniture.com'},
    {name:'ECR4Kids', host:'www.ecr4kids.com'},
    {name:'Guidecraft', host:'www.guidecraft.com'}
  ]
};
