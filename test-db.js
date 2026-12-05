const connection = require("./server/db");

async function testConnection() {
  try {
    const db = await connection;

    const [rows] = await db.query(
      "SELECT VERSION() AS version, DATABASE() AS database_name",
    );

    console.log("Database connection successful!");
    console.log(rows[0]);

    await db.end();
  } catch (error) {
    console.error("Database connection failed:");
    console.error(error.message);
  }
}

testConnection();
