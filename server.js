const express = require("express");
const db = require("./server/db");

const app = express();

app.use(express.static("public"));

app.get("/api/test-db", async (req, res) => {
     const connection = await db;
     const [rows] = await connection.query("select version() as version");

     res.send(rows);
})


//GET MEMBERS
app.get("/api/members", async (req, res) => {
try {
      const connection = await db;
      const [rows] = await connection.query(
        "SELECT id, NAME AS name, email, phone FROM members",
      );

      res.send(rows);
} catch (error) {
      res.status(500)
      res.send("Failed to load members");
      console.error("Error loading members", error);
}
});

//DELETE MEMBERS
app.delete("/api/members/:id", async (req, res) => {
      try {
            const connection = await db;
            
            const id = req.params.id;

          const [row] = await connection.execute("delete from members where id = ?", [id]);

          if (row.affectedRows === 0) {
            res.status(404)
            return
          }

          res.status(200)
      } catch (error) {
                  res.status(500);
                  res.send("Failed to delete members");
                  console.error("Error deleting members", error);
      }
})

app.listen(3000, startApp)

function startApp() {
      console.log("start app")
}