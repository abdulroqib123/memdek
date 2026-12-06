import { handleMemberActions, membersTable } from "./components/membersTable.js";

const members = [
      {
            name: "Ada",
            email: "ada@gmial.com",
            phone: "2345678"
      },
      {
            name: "Ada",
            email: "ada@gmial.com",
            phone: "2345678"
      }
]

async function loadMembers() {
      const res = await fetch("/api/members")

     if(res.ok === false) {
      throw new Error("Failed to load members");
     }

     const members = await res.json();

      membersTable(members)
      handleMemberActions();
}

await loadMembers()