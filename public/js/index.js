import { handleMemberActions } from "./components/membersTable.js";
import { loadMembers } from "./members.js";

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

await loadMembers()
handleMemberActions();