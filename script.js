let habits = JSON.parse(localStorage.getItem("habits")) || [];
let habitType = "simple";

// Save
function save() {
    localStorage.setItem("habits", JSON.stringify(habits));
}

// Date
function getToday() {
    return new Date().toISOString().split("T")[0];
}

// Modal
function openModal() {
    document.getElementById("modal").style.display = "block";
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}

function setType(type) {
    habitType = type;

    document.getElementById("goalInput").style.display =
        type === "count" ? "block" : "none";
}

// Add Habit
function addHabit() {
    const name = document.getElementById("habitInput").value;

    if (!name) return alert("Enter habit");

    let goal = habitType === "count"
        ? Number(document.getElementById("goalInput").value) || 1
        : 1;

    habits.push({
        name,
        type: habitType,
        goal,
        count: 0,
        lastUpdated: "",
        dates: []
    });

    closeModal();
    save();
    render();
}

// Reset daily
function resetDaily(habit) {
    if (habit.lastUpdated !== getToday()) {
        habit.count = 0;
        habit.lastUpdated = getToday();
    }
}

// Toggle Habit
function toggleHabit(index) {
    let h = habits[index];
    let today = getToday();

    resetDaily(h);

    if (h.type === "simple") {
        if (!h.dates.includes(today)) {
            h.dates.push(today);
            h.count = 1;
            confetti();
        }
    } else {
        if (h.count < h.goal) {
            h.count++;

            if (h.count === h.goal) {
                h.dates.push(today);
                confetti();
            }
        }
    }

    save();
    render();
}

// Delete
function deleteHabit(index) {
    habits.splice(index, 1);
    save();
    render();
}

// Calendar
function renderCalendar() {
    const cal = document.getElementById("calendar");
    cal.innerHTML = "";

    const today = new Date();

    for (let i = 6; i >= 0; i--) {
        let d = new Date();
        d.setDate(today.getDate() - i);

        let dateStr = d.toISOString().split("T")[0];

        const div = document.createElement("div");
        div.className = "day";

        if (habits.some(h => h.dates.includes(dateStr))) {
            div.classList.add("active");
        }

        cal.appendChild(div);
    }
}

// Render
function render() {
    let container = document.getElementById("habitContainer");
    container.innerHTML = "";

    habits.forEach((h, i) => {

        resetDaily(h);

        let progress = (h.count / h.goal) * 100;

        container.innerHTML += `
        <div class="habit-card">
            <h3>${h.name}</h3>

            <p>${h.count}/${h.goal}</p>

            <button onclick="toggleHabit(${i})">Done</button>
            <button onclick="deleteHabit(${i})">❌</button>

            <div class="progress-bar">
                <div class="progress" style="width:${progress}%"></div>
            </div>
        </div>
        `;
    });

    renderCalendar();
}

render();