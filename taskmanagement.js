const fs = require("fs");
const readline = require("readline");
 
const DATA_FILE = __dirname +"/Task_Managaement_and_Lab"  +"tasks.json";
const PRIORITY_ORDER = { low: 1, medium: 2, high: 3 };

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

class TaskManager {
  constructor(username) {
    this.username = username;
    this.tasks = [];
    this.loadTasks();
  }

  loadTasks() {
    if (fs.existsSync(DATA_FILE)) {
      const data = JSON.parse(fs.readFileSync(DATA_FILE));
      this.tasks = data[this.username] || [];
    }
  }

  saveTasks() {
    let data = {};
    if (fs.existsSync(DATA_FILE)) {
      data = JSON.parse(fs.readFileSync(DATA_FILE));
    }
    data[this.username] = this.tasks;
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
  }

  generateId() {
    return this.tasks.length
      ? Math.max(...this.tasks.map((t) => t.id)) + 1
      : 1;
  }

  async addTask() {
    const title = await ask("Title: ");
    const description = await ask("Description: ");
    const priority = await this.getPriority();
    const dueDate = await ask("Due Date (YYYY-MM-DD or blank): ");

    const task = {
      id: this.generateId(),
      title,
      description,
      priority,
      dueDate: dueDate || null,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    this.tasks.push(task);
    console.log(" Task added");
  }

  viewTasks(filter = null) {
    if (!this.tasks.length) return console.log("No tasks found.");

    this.tasks.forEach((t) => {
      if (filter === null || t.completed === filter) {
        console.log(`
ID: ${t.id}
Title: ${t.title}
Priority: ${t.priority}
Due Date: ${t.dueDate}
Completed: ${t.completed}
Created At: ${t.createdAt}
-------------------------`);
      }
    });
  }

  async editTask() {
    const id = Number(await ask("Task ID: "));
    const task = this.tasks.find((t) => t.id === id);
    if (!task) return console.log("❌ Task not found");

    task.title = (await ask("New title: ")) || task.title;
    task.description = (await ask("New description: ")) || task.description;
    task.priority = await this.getPriority(task.priority);
    task.dueDate = (await ask("New due date: ")) || task.dueDate;

    console.log("✏️ Task updated");
  }

  async deleteTask() {
    const id = Number(await ask("Task ID: "));
    this.tasks = this.tasks.filter((t) => t.id !== id);
    console.log("Task deleted");
  }

  async toggleComplete() {
    const id = Number(await ask("Task ID: "));
    const task = this.tasks.find((t) => t.id === id);
    if (!task) return console.log("Task not found");
    task.completed = !task.completed;
    console.log("✔️ Status updated");
  }

  sortTasks() {
    this.tasks.sort(
      (a, b) => PRIORITY_ORDER[b.priority] - PRIORITY_ORDER[a.priority]
    );
    console.log(" Sorted by priority");
  }

  stats() {
    const total = this.tasks.length;
    const completed = this.tasks.filter((t) => t.completed).length;
    console.log(` Total: ${total}, Completed: ${completed}`);
  }

  async getPriority(defaultVal = "medium") {
    const p = (await ask("Priority (low/medium/high): ")) || defaultVal;
    return ["low", "medium", "high"].includes(p) ? p : defaultVal;
  }
}

async function main() {
  const username = await ask("Username: ");
  const manager = new TaskManager(username);

  while (true) {
    console.log(`
1. Add Task
2. View Tasks
3. View Completed
4. View Incomplete
5. Edit Task
6. Delete Task
7. Toggle Complete
8. Sort by Priority
9. Statistics
0. Save & Exit
`);

    const choice = await ask("Choose: ");

    switch (choice) {
      case "1": await manager.addTask(); break;
      case "2": manager.viewTasks(); break;
      case "3": manager.viewTasks(true); break;
      case "4": manager.viewTasks(false); break;
      case "5": await manager.editTask(); break;
      case "6": await manager.deleteTask(); break;
      case "7": await manager.toggleComplete(); break;
      case "8": manager.sortTasks(); break;
      case "9": manager.stats(); break;
      case "0":
        manager.saveTasks();
        rl.close();
        console.log("Saved. Goodbye!");
        return;
      default: console.log("Invalid option");
    }
  }
}

main();
