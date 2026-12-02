const path = require("path");

const express = require("express");
const router = express.Router();
const bodyParser = require('body-parser');

const rootDir = require("../utils/path");

router.get("/", (req, res, next) => {
  res.sendFile(path.join(rootDir, "./", "views", "home.html"));
});

router.get("/contact-us", (req, res, next) => {
  res.sendFile(path.join(rootDir, "./", "views", "contactUs.html"));
});

router.post("/contact-us", (req, res, next) => {
  res.sendFile(path.join(rootDir, "./", "views", "response.html"));
  console.log("Response body = ", req.body);
});

module.exports = router;
