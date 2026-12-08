const express = require("express");
const db = require("./server/db");

const app = express();

app.use(express.json());
app.use(express.static("public"));

app.get("/api/test-db", async (req, res) => {
     const connection = await db;
     const [rows] = await connection.query("select version() as version");

     res.send(rows);
})


//CREATE MEMBERS
app.post("/api/members", async (req, res) => {
      const name = req.body.name;
      const email = req.body.email;
      const phone = req.body.phone;

      if(!name || !email || !phone) {
            res.status(400).send("Missing required fields");
            return
      }

      try {
            const connection = await db;

            
            const [rowSelected] = await connection.query(
        "SELECT id FROM members WHERE email = ?", [email]
      );

      if (rowSelected.length >= 0) {
        res.status(400).send("Member already exists");
        return;
      }

      const [row] = await connection.execute(
        "INSERT into members (NAME, email, phone) VALUES (?, ?, ?)",
        [name, email, phone],
      );

      res.status(201).send("Member added");
      } catch (error) {
                 res.status(500).send("Failed to add member");
                 console.error("Error adding member", error);
      }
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
      res.status(500).send("Failed to load members");
      console.error("Error loading members", error);
}
});

//UPDATE MEMBERS
app.put("/api/members/:id", async (req, res) => {
      const id = req.params.id;
      const name = req.body.name;
      const email = req.body.email;
      const phone = req.body.phone;

      if(!name || !email || !phone) {
            res.status(400).send("Missing required fields");
            return
      }

      try {
            const connection = await db;

            const [rowSelected] = await connection.query(
        "SELECT id FROM members WHERE id = ?", [id]
      );

      if (rowSelected.length === 0) {
        res.status(404).send("Member not found");
        return;
      }

      const [row] = await connection.execute(
        "UPDATE members SET NAME = ?, email = ?, phone = ? WHERE id = ?",
        [name, email, phone, id],
      );

      res.status(200).send("Member updated");
      } catch (error) {
                 res.status(500).send("Failed to update member");
                 console.error("Error updating member", error);
      }
})

//DELETE MEMBERS
app.delete("/api/members/:id", async (req, res) => {
      try {
            const connection = await db;
            const id = req.params.id;

          const [row] = await connection.execute("DELETE FROM members WHERE id = ?", [id]);

          if (row.affectedRows === 0) {
            res.status(404).send("Member not found");
            return
          }

          res.status(200).send("Member deleted");
      } catch (error) {
                  res.status(500).send("Failed to delete members");
                  console.error("Error deleting members", error);
      }
})

app.listen(3000, startApp)

function startApp() {
      console.log("start app")
}