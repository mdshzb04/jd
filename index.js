// body headers query parameters
const express = require('express');   // Import express
const bodyParser = require("body-parser"); // Import body-parser
const app = express();                // Create express app
const port = process.env.POST || 3000;                    // Define port

// Middleware to parse JSON request bodies
app.use(bodyParser.json());

// Route 1: Root POST request
app.post('/', function(req, res) {
  res.send({
    message: "2 + 2 = 4"
  });
});

// Route 2: /route-handle POST request
app.post("/route-handle", function(req, res) {
//   const message=req.body.message;
const message=req.query.message;
  console.log(message);
  res.json({
    output: "kilocode"
  });
});


// Start the server
app.listen(port, function() {
  console.log(` Server is running on ${port}`);
});
