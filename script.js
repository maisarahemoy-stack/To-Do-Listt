
const input = document.querySelector("input");
const btn = document.querySelector("button");
const list = document.querySelector(".todo-list");

btn.addEventListener("click", () => {
    if (input.value === "") {
        alert("Isi tugas dulu!");
        return;
    }

    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = input.value;

    const action = document.createElement("div");
    action.className = "action";

    const done = document.createElement("button");
    done.textContent = "Selesai";
    done.className = "done";

    const del = document.createElement("button");
    del.textContent = "Hapus";
    del.className = "delete";

    done.onclick = () => li.classList.toggle("completed");
    del.onclick = () => li.remove();

    action.append(done, del);
    li.append(span, action);
    list.append(li);

    input.value = "";
});

