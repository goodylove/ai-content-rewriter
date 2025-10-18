const express = require("express");
const { transformController } = require("../controller/transformController");

const Router = express.Router();

Router.post("/transform", transformController);

module.exports = Router;
