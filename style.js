function addTask() {
    var taskInput = document.getElementById("taskInput");
    var taskText = taskInput.value.trim();

    if (taskText === "") {
        return;
    }

    var li = document.createElement("li");

    var checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    var span = document.createElement("span");
    span.setAttribute("dir", "auto");
    span.textContent = taskText;

    var editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "edit-btn";

    var deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    document.getElementById("taskList").appendChild(li);
    taskInput.value = "";

    deleteBtn.addEventListener("click", function () {
        li.remove();
    });

    editBtn.addEventListener("click", function () {
        if (editBtn.textContent === "Edit") {
            startEdit(li, span, editBtn);
        } else {
            saveEdit(li, editBtn);
        }
    });
}


function startEdit(li, span, editBtn) {
    var input = document.createElement("input");
    input.type = "text";
    input.value = span.textContent;
    input.setAttribute("dir", "auto");
    input.className = "edit-input";

    span.style.display = "none";
    li.insertBefore(input, span);

    input.focus();

    editBtn.textContent = "Save";
    editBtn.className = "edit-btn save-mode";

    input.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
            saveEdit(li, editBtn);
        }
    });
}


function saveEdit(li, editBtn) {
    var input = li.querySelector(".edit-input");
    var span = li.querySelector("span");

    if (!input || !span) return;

    var newText = input.value.trim();

    if (newText === "") {
        input.focus();
        return;
    }

    span.textContent = newText;
    span.style.display = "";

    input.remove();

    editBtn.textContent = "Edit";
    editBtn.className = "edit-btn";
}
