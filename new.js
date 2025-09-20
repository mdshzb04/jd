// body headers query parameters
const express = require('express');   // Import express
const bodyParser = require("body-parser"); // Import body-parser
const app = express();                // Create express app
const port = process.env.POST || 3000;                    // Define port

// Middleware to parse JSON request bodies
// app.use(bodyParser.json());

// Route 1: Root POST request
app.get('/', (req, res)=> {
  console.log(req.headers.authorization);
  setTimeout(function(){
    res.status(401).send('Hello')
  },4000)
});



// Start the server
app.listen(3000, function() {
  
});
