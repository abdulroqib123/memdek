import {
  membersTable,
} from "./components/membersTable.js";

export async function loadMembers() {
  const res = await fetch("/api/members");

  if (res.ok === false) {
    throw new Error("Failed to load members");
  }

  const members = await res.json();

  membersTable(members);
}
