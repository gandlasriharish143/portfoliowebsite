const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "sriharish@143",
  database: "portfolio_db"
});

db.connect((err) => {
  if (err) {
    console.log("DB not connected ❌");
  } else {
    console.log("DB connected ✔");
  }
});

module.exports = db;