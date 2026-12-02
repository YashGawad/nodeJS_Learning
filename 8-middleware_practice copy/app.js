const path = require("path");

const express = require("express");
const bodyParser = require("body-parser");

const router = require("./routes/handleRoute");
const rootdir = require("./utils/path");
const app = express();

app.use((req, res, next) => {
  console.log(req.url);
  next();
});

app.use((req, res, next) => {
  console.log(req.method);
  next();
});

app.use(bodyParser.urlencoded());

app.use(router);

app.use((req, res, next) => {
  res.status(404).sendFile(path.join(rootdir, "views", "404.html"));
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
