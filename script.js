//  Settings and elements
const STORAGE_KEY = "todo-app-tasks";

const form = document.querySelector("#todo-form");
const input = document.querySelector("#todo-input");
const message = document.querySelector("#message");
const filtersEl = document.querySelector(".filters");
const chips = document.querySelectorAll("[data-filter]");
const countEls = document.querySelectorAll("[data-count]");
const summary = document.querySelector("#summary");
const list = document.querySelector("#todo-list");
const openCount = document.querySelector("#open-count");
const clearBtn = document.querySelector("#clear-completed");

// Error messages
const emptyMessages = {
    all: "No tasks yet. Add your first one above.",
    active: "Nothing left to do.",
    done: "No completed tasks yet.",
};

// State: the array is the truth, the page is a picture of it
let todos = loadTodos();
let filter = "all";

// 3. Saving and loading
function loadTodos() {
    try {

        // saved text on localstorage
        const raw = localStorage.getItem(STORAGE_KEY);

        // if no text found returns empty array
        if (!raw) return [];

        // convert saved text to javascript values
        const data = JSON.parse(raw);
        if (!Array.isArray(data)) return [];

        // filter will create new array with the item for which the function returns true 
        return data.filter(function (item) {
            return (
                // itme will go to the array only if all conditions are true
                item &&
                typeof item.id === "number" &&
                typeof item.text === "string" &&
                typeof item.done === "boolean" &&
                typeof item.createdAt === "number"
            );
        });
    } catch (error) {
        return [];
    }
}

function saveTodos() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch (error) {
        showMessage("Could not save your tasks in this browser.");
    }
}

function showMessage(text) {
    message.textContent = text;
}

// 4. Small helper
function formatDate(timestamp) {
    return new Date(timestamp).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
    });
}

// 5. Build one list item from one task object
function createItem(todo, index) {
    const li = document.createElement("li");
    li.className = todo.done ? "todo-item done" : "todo-item";
    li.dataset.id = todo.id;

    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.setAttribute("aria-hidden", "true");
    avatar.textContent = String(index + 1).padStart(2, "0");

    const body = document.createElement("div");
    const title = document.createElement("p");
    title.className = "task-text";
    title.textContent = todo.text;
    const meta = document.createElement("p");
    meta.className = "task-meta";
    meta.textContent = `Added ${formatDate(todo.createdAt)}`;
    body.append(title, meta);

    const actions = document.createElement("div");
    actions.className = "actions";

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.className = "tag";
    toggleBtn.dataset.action = "toggle";
    toggleBtn.textContent = todo.done ? "Undo" : "Mark done";
    toggleBtn.setAttribute(
        "aria-label",
        todo.done ? `Mark "${todo.text}" as not done` : `Mark "${todo.text}" as done`
    );

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "tag danger";
    deleteBtn.dataset.action = "delete";
    deleteBtn.textContent = "Delete";
    deleteBtn.setAttribute("aria-label", `Delete "${todo.text}"`);

    actions.append(toggleBtn, deleteBtn);
    li.append(avatar, body, actions);
    return li;
}

// 6. Draw everything from the array
function render() {
    const openTotal = todos.filter(function (todo) {
        return !todo.done;
    }).length;

    const totals = {
        all: todos.length,
        active: openTotal,
        done: todos.length - openTotal,
    };

    countEls.forEach(function (el) {
        el.textContent = totals[el.dataset.count];
    });

    chips.forEach(function (chip) {
        chip.setAttribute("aria-pressed", String(chip.dataset.filter === filter));
    });

    const visible = todos.filter(function (todo) {
        if (filter === "active") return !todo.done;
        if (filter === "done") return todo.done;
        return true;
    });

    list.replaceChildren();

    if (visible.length === 0) {
        const empty = document.createElement("li");
        empty.className = "empty";
        empty.textContent = emptyMessages[filter];
        list.append(empty);
    } else {
        visible.forEach(function (todo, index) {
            list.append(createItem(todo, index));
        });
    }

    summary.textContent = `${visible.length} of ${todos.length} ${todos.length === 1 ? "task" : "tasks"}`;
    openCount.textContent = openTotal;
    clearBtn.disabled = totals.done === 0;
}

// 7. Actions: change the array, save it, redraw
function addTodo(text) {
    todos.unshift({ id: Date.now(), text: text, done: false, createdAt: Date.now() });
    saveTodos();
    render();
}

function toggleTodo(id) {
    todos = todos.map(function (todo) {
        return todo.id === id ? { ...todo, done: !todo.done } : todo;
    });
    saveTodos();
    render();

    // The list was redrawn, so give keyboard focus back to the same button
    const again = list.querySelector(`[data-id="${id}"] [data-action="toggle"]`);
    if (again) again.focus();
}

function deleteTodo(id) {
    todos = todos.filter(function (todo) {
        return todo.id !== id;
    });
    saveTodos();
    render();
    input.focus();
}

function clearCompleted() {
    todos = todos.filter(function (todo) {
        return !todo.done;
    });
    saveTodos();
    render();
    input.focus();
}

// 8. Events
form.addEventListener("submit", function (event) {
    event.preventDefault();

    const text = input.value.trim();

    if (text === "") {
        showMessage("Please type a task first.");
        return;
    }

    const exists = todos.some(function (todo) {
        return todo.text.toLowerCase() === text.toLowerCase();
    });

    if (exists) {
        showMessage("That task is already on your list.");
        return;
    }

    filter = "all";
    addTodo(text);
    input.value = "";
    showMessage("");
    input.focus();
});

input.addEventListener("input", function () {
    showMessage("");
});

// One listener on the list handles every button, even ones added later
list.addEventListener("click", function (event) {
    const button = event.target.closest("button[data-action]");
    if (!button) return;

    const id = Number(button.closest(".todo-item").dataset.id);

    if (button.dataset.action === "toggle") {
        toggleTodo(id);
    } else if (button.dataset.action === "delete") {
        deleteTodo(id);
    }
});

filtersEl.addEventListener("click", function (event) {
    const chip = event.target.closest("[data-filter]");
    if (!chip) return;

    filter = chip.dataset.filter;
    render();
});

clearBtn.addEventListener("click", clearCompleted);

// 9. Draw once when the page loads
render();