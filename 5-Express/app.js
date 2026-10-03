// Core module
//const http = require("http");

// External module
const express = require("express");

// Local Module
const requestHandler = require("./user");

const app = express();

app.use('/',(req, res, next) => {
  console.log("Came in first middleware", req.url, req.method);
  //res.send("<p>In a first midleware</p>")
  next();
});

app.use('/submit-details',(req, res, next) => {
  console.log("Came in second middleware", req.url, req.method);
  res.send("<p>In a second middleware</p>");
});

app.use((req,res,next) => {
  console.log("Another first middleware");
  res.send("<p>Another middlewaare</p>");
})
//const server = http.createServer(app);

const port = 3000;
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
