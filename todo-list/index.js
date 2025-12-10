const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");

function addFunction() {
  const inputText = input.value.trim();

  if (inputText === "") return alert("Please enter a todo");

  const listItem = document.createElement("li");
  listItem.textContent = inputText;
  listItem.classList.add(
    "list-group-item",
    "d-flex",
    "justify-content-between",
    "align-items-center"
  );

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("btn", "btn-danger");
  deleteBtn.addEventListener("click", function del() {
    listItem.remove();
  });

  todoList.appendChild(listItem);
  listItem.appendChild(deleteBtn);

  input.value = "";
}

addBtn.addEventListener("click", addFunction);
