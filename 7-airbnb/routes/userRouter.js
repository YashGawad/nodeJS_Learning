//Core Modules
const path = require('path');

//External Modules
const express = require('express');
const userRouter = express.Router();

//Internal Modules
const rootDir = require('../utils/pathUtil');

userRouter.get("/", (req, res, next) => {
  console.log("Welcome to home page");
  res.sendFile(path.join(rootDir, "views", "home.html"));
});

module.exports = userRouter;