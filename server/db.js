const mysql = require("mysql2/promise");

const connection = mysql.createConnection({
  host: "127.0.0.1",
  user: "root",
  password: "",
  database: "memdek",
  port: 3306,
});

module.exports = connection;
