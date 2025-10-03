async function loadTodos() {
  const res = await fetch("http://localhost:3000/todos");
  const todos = await res.json();

  const table = document.getElementById("todoTable");
  table.innerHTML = "";

  todos.forEach((todo, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td class="border px-4 py-2">${index + 1}</td>
      <td class="border px-4 py-2" contenteditable="false" id="title-${index}">${todo.title}</td>
      <td class="border px-4 py-2" contenteditable="false" id="details-${index}">${todo.details}</td>
      <td class="border px-4 py-2">
        <button onclick="toggleEdit(${index})" id="edit-btn-${index}" class="bg-yellow-300 px-2 rounded">Edit</button>
        <button onclick="deleteTodo(${index})" class="bg-red-500 px-2 rounded text-white">Delete</button>
      </td>
    `;
    table.appendChild(row);
  });
}

async function deleteTodo(index) {
  await fetch(`http://localhost:3000/todos/${index}`, { method: "DELETE" });
  loadTodos();
}

async function toggleEdit(index) {
  const titleCell = document.getElementById(`title-${index}`);
  const detailsCell = document.getElementById(`details-${index}`);
  const editBtn = document.getElementById(`edit-btn-${index}`);

  if (editBtn.innerText === "Edit") {
    titleCell.contentEditable = "true";
    detailsCell.contentEditable = "true";
    titleCell.focus();
    editBtn.innerText = "Save";
    editBtn.classList.remove("bg-yellow-300");
    editBtn.classList.add("bg-green-500", "text-white");
  } else {
    const newTitle = titleCell.innerText.trim();
    const newDetails = detailsCell.innerText.trim();

    if (!newTitle || !newDetails) {
      alert("Both fields are required");
      return;
    }

    await fetch(`http://localhost:3000/todos/${index}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTitle, details: newDetails })
    });

    titleCell.contentEditable = "false";
    detailsCell.contentEditable = "false";
    editBtn.innerText = "Edit";
    editBtn.classList.remove("bg-green-500", "text-white");
    editBtn.classList.add("bg-yellow-300");
    loadTodos();
  }
}

window.onload = loadTodos;
