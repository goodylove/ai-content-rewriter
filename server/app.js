require("dotenv").config();

const express = require("express");
const cors = require("cors");
const transformRouter = require("./routes/transformRoutes.js");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/v1", transformRouter);
app.get("/", (req, res) => {
  res.send({ status: "ok" });
});

module.exports = app;
