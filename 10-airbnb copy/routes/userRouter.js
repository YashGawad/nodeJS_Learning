//Core Modules
const path = require("path");

//External Modules
const express = require("express");
const userRouter = express.Router();

//Internal Modules
const { registeredHomes } = require("./hostRouter");

userRouter.get("/", (req, res, next) => {
  console.log("Registered homes =", registeredHomes);
  res.render("home", { registeredHomes: registeredHomes });
});

module.exports = userRouter;
