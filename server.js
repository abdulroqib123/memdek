const express = require("express");
const db = require("./server/db");

const app = express();

app.use(express.static("public"));

app.get("/api/test-db", async (req, res) => {
     const connection = await db;
     const [rows] = await connection.query("select version() as version");

     res.send(rows);
})

app.get("/api/members", async (req, res) => {
try {
      const connection = await db;
      const [rows] = await connection.query("select * from members");

      res.send(rows);
} catch (error) {
      res.status(500)
      res.send("Failed to load members");
      console.error("Error loading members", error);
}
});

app.listen(3000, startApp)

function startApp() {
      console.log("start app")
}