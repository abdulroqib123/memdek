import {loadMembers} from "../members.js"

export function membersTable(members) {
  const membersTable = document.getElementById("memberTable");
membersTable.innerHTML = "";

if(members.length === 0) {
  membersTable.innerHTML = `
  <tr class="muted">
  <td colSpan="4">No members</td>
  </tr>`;
  return;
}

  members.forEach((memb) => {
    const row = createMemberRow(memb);
    membersTable.append(row);
  });

}

function createMemberRow(member) {
  const row = document.createElement("tr");
  row.dataset.id = member.id;
  
  const nameSlot = document.createElement("td");
  nameSlot.textContent = member.name;

  const emailSlot = document.createElement("td");
  emailSlot.textContent = member.email;

  const phoneSlot = document.createElement("td");
  phoneSlot.textContent = member.phone;

  const actionsSlot = document.createElement("td");
  actionsSlot.classList.add("actionContainer");
  actionsSlot.innerHTML = `
            <button type="button" class="iconBtn editMember">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M12 20h9" />
                      <path
                        d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"
                      />
                    </svg>
                  </button>

                  <button type="button" class="iconBtn deleteMember">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6l-1 14H6L5 6" />
                      <path d="M10 11v6" />
                      <path d="M14 11v6" />
                      <path d="M9 6V4h6v2" />
                    </svg>
                  </button>
                  `;

  row.append(nameSlot, emailSlot, phoneSlot, actionsSlot);

  return row;
}

export function handleMemberActions() {
    const membersTable = document.getElementById("memberTable");

    membersTable.addEventListener("click", async (e) => {
      const button = e.target.closest("button");

      if (!button) return;

      const row = button.closest("tr");
      const id = row.dataset.id;

      if (button.classList.contains("deleteMember")) {
        if(!confirm("Delete this member?")) return;

        console.log("delete")

        try {
          const res = await fetch(`/api/members/${id}`, { method: "delete" });

          if (res.status === 404) {
            throw new Error("Member not found.");
          }

        if (!res.ok) {
          throw new Error("Failed to delete member");
        }
        
        console.log("Member deleted")
        await loadMembers();
        
      } catch (error) {
          console.error(error)
        }
      }

      if (button.classList.contains("editMember")) {
        console.log("edit")
      }
    })
}