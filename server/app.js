require("dotenv").config();
const dirname = require("path")
const fileURLToPath = require("url")
import path from "path";

const express = require("express");
const cors = require("cors");
const transformRouter = require("./routes/transformRoutes.js");



const app = express();
// Serve static frontend files (React/Vite build)
app.use(express.static(path.resolve(__dirname,"./client/dist")))
// Serve index.html for all unmatched routes (SPA fallback)
app.get("*", (req, res) => {
  res.sendFile(path.resolve(__dirname, "./client/dist/index.html"));
});
app.use(cors());
app.use(express.json()); 

app.use("/api/v1", transformRouter);
app.get("/", (req, res) => {
  res.send({ status: "ok" });
});

module.exports = app;
