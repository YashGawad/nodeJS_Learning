const express = require("express");

const bodyParser = require("body-parser");

const app = express();

// const server = http.createServer((req, res) => {
//   console.log(req.url);
// });
app.use((req, res, next) => {
  console.log(req.url);
  next();
});

app.use((req, res, next) => {
  console.log(req.method);
  next();
});

app.get("/", (req, res, next) => {
  console.log("In a home page")
  res.send('<a link href="/contact-us">Contact us</a>');
});

app.get("/contact-us", (req, res, next) => {
  console.log("In a contact us page");
  res.send(`
    <form action="/contact-us" method="post">

      <input type="text" id="name" name="name" placeholder="Enter Name"><br>

      <input type="email" id="email" name="email" placeholder="Enter email"><br>
      
      <button type="submit">Submit</button>
    </form>
  `);
});


app.post("/contact-us", (req, res, next) => {
  res.send(`<h1>Thank you for submitting the form</h1>`);
  console.log("Contact us for post without bodyParser");
  next();
})

app.use(bodyParser.urlencoded({ extended: true }));

app.post("/contact-us", (req, res, next) => {
  console.log("Contact us for post with bodyParser", req.body);
})
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
