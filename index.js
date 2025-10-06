const express = require('express');

// points to express object 
const app = express();

//Use the get method to get something from a server
//enter the root path of the server

//The secound part is a fuction 
//added the request and response objects 
app.get('/', (request, response)=>{
    // root api
    response.send('Starting Server');

});

//the express server is listen on port 3000
app.listen(3000);

