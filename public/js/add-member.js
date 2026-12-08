const form = document.getElementById("form");
const errorText = document.getElementById("errorText");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const memberName = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();

  if (!memberName || !email || !phone) {
    errorText.textContent = "Required fields must be filled";
    return;
  }

  try {
    const res = await fetch("/api/members", {
      method: "POST",
      body: JSON.stringify({
        name: memberName,
        email: email,
        phone: phone,
      }),
      headers: {
        "Content-type": "application/json",
      },
    });

    if (res.ok) {
      window.location.href = "index.html";
    }

  } catch (error) {
    errorText.textContent = "Failed to delete member." + " " + error;
  }
});
