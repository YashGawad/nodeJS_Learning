//Core Modules
const path = require("path");

//External Modules
const express = require("express");
const bodyParser = require("body-parser");

//Internal Modules
const userRouter = require("./routes/userRouter");
const {hostRouter} = require("./routes/hostRouter");
const rootDir = require("./utils/pathUtil");

const app = express();

app.set('view engine', 'ejs');
app.set('views', 'views');

app.use((req, res, next) => {
  console.log(`req.method: ${req.method}, req.url: ${req.url}`);
  next();
});

app.use(express.static(path.join(rootDir, "public")));

app.use(bodyParser.urlencoded());
app.use(userRouter);
app.use("/host", hostRouter);


app.use((req, res, next) => {
  res.status(404).sendFile(path.join(rootDir, "views", "404NotFound.html"));
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
