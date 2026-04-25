class TaskManager {
    constructor() {
        this.tasks = this.loadTasks();
        this.currentFilter = "all";
        this.init();
    }

    loadTasks() {
        const savedTasks = localStorage.getItem("tasks");
        return savedTasks ? JSON.parse(savedTasks) : [];
    }

    saveTasks() {
        localStorage.setItem("tasks", JSON.stringify(this.tasks));
    }

    addTask(text) {
        if (!text?.trim()) return;
        const task = {
            id: Date.now(),
            text: text.trim(),
            completed: false,
            createdAt: new Date().toISOString(),
        };
        this.tasks.push(task);
        this.saveTasks();
        this.renderTasks();
    }

    toggleTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            this.saveTasks();
            this.renderTasks();
        }
    }

    deleteTask(id) {
        this.tasks = this.tasks.filter(t => t.id !== id);
        this.saveTasks();
        this.renderTasks();
    }

    getFilteredTasks() {
        if (this.currentFilter === "active") {
            return this.tasks.filter(t => !t.completed);
        } else if (this.currentFilter === "completed") {
            return this.tasks.filter(t => t.completed);
        }
        return this.tasks;
    }

    renderTasks() {
        const taskList = document.getElementById("taskList");
        const filteredTasks = this.getFilteredTasks();

        if (filteredTasks.length === 0) {
            taskList.innerHTML = '<div class="task-item" style="text-align: center; color: #999;">Нет задач</div>';
        } else {
            taskList.innerHTML = filteredTasks.map(task => `
                <div class="task-item ${task.completed ? 'completed' : ''}">
                    <div class="task-content">
                        <input type="checkbox" class="task-checkbox" data-id="${task.id}" ${task.completed ? 'checked' : ''}>
                        <span class="task-text">${this.escapeHtml(task.text)}</span>
                    </div>
                    <button class="task-delete" data-id="${task.id}">Удалить</button>
                </div>
            `).join('');
        }
        this.updateStats();
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    updateStats() {
        document.getElementById("totalTasks").textContent = this.tasks.length;
        document.getElementById("completedTasks").textContent = this.tasks.filter(t => t.completed).length;
    }

    attachEventListeners() {
        document.getElementById("addTask").addEventListener("click", () => {
            const input = document.getElementById("taskInput");
            this.addTask(input.value);
            input.value = "";
        });

        document.getElementById("taskInput").addEventListener("keypress", (e) => {
            if (e.key === "Enter") {
                this.addTask(e.target.value);
                e.target.value = "";
            }
        });

        document.getElementById("taskList").addEventListener("click", (e) => {
            const id = parseInt(e.target.dataset.id);
            if (e.target.classList.contains("task-checkbox")) {
                this.toggleTask(id);
            } else if (e.target.classList.contains("task-delete")) {
                this.deleteTask(id);
            }
        });

        document.querySelectorAll(".filter-btn").forEach((btn) => {
            btn.addEventListener("click", (e) => {
                document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
                e.target.classList.add("active");
                this.currentFilter = e.target.dataset.filter;
                this.renderTasks();
            });
        });
    }

    init() {
        this.attachEventListeners();
        this.renderTasks();
    }
}

const app = new TaskManager();