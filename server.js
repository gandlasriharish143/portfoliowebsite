const express = require("express");
const db = require("./db");

const app = express();

app.get("/", (req, res) => {
  db.query("SELECT NOW()", (err, result) => {
    if (err) {
      res.send("DB error ❌");
    } else {
      res.send(result);
    }
  });
});

app.listen(3000, () => {
  console.log("Server running");
});