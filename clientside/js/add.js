async function saveData() {
  let title = document.getElementById("title").value.trim();
  let details = document.getElementById("details").value.trim();

  if (!title || !details) {
    alert("Please fill in both fields!");
    return;
  }

  await fetch("http://localhost:3000/todos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, details })
  });

  window.location.href = "../pages/home.html";
}
