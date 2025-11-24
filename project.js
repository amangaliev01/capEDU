let tasks = [];

document.getElementById("addBtn").onclick = function() {
    let text = document.getElementById("taskText").value.trim();
    let minutes = Number(document.getElementById("taskMinutes").value);

    if (text === "" || minutes <= 0) {
        alert("Введите название и время");
        return;
    }

    let task = {
        id: Date.now(),
        text: text,
        timeLeft: minutes * 60, 
        interval: null
    };

    tasks.push(task);
    showTasks();

    document.getElementById("taskText").value = "";
    document.getElementById("taskMinutes").value = "";
};


function showTasks() {
    let box = document.getElementById("taskList");
    box.innerHTML = "";

    tasks.forEach(task => {
        let div = document.createElement("div");
        div.className = "task";

        let timerText = formatTime(task.timeLeft);

        div.innerHTML = `
            <b>${task.text}</b>
            <span class="time">(${timerText})</span><br>
            <button onclick="startTimer(${task.id})">Старт</button>
            <button onclick="resetTimer(${task.id})">Сброс</button>
            <button onclick="deleteTask(${task.id})">Удалить</button>
        `;

        box.appendChild(div);
    });
}

function startTimer(id) {
    let task = tasks.find(t => t.id === id);

    if (task.interval) return;

    task.interval = setInterval(() => {
        task.timeLeft--;
        if (task.timeLeft <= 0) {
            clearInterval(task.interval);
            task.interval = null;
            alert("Таймер закончился: " + task.text);
        }
        showTasks();
    }, 1000);
}

function resetTimer(id) {
    let task = tasks.find(t => t.id === id);
    clearInterval(task.interval);
    task.interval = null;
    task.timeLeft = 0;
    showTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    showTasks();
}

function formatTime(seconds) {
    let m = Math.floor(seconds / 60);
    let s = seconds % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
}
