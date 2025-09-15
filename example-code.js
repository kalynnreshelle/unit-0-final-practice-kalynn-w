// === Daily Life & Habit Tracker Examples ===

// 1. Values, Data Types, and Operations
// Purpose: Store a streak number and a task name, then log them
let streak = 5;  // number type
let taskName = "Wash the dishes"; // string type
console.log("Current streak: " + streak + " days");

// 2. Stringing Characters Together
// Purpose: Use string interpolation to give a motivational message
console.log(`Great job! You completed: ${taskName}`);

// 3. Control Structures and Logic
// Purpose: Check if a task is completed and log different messages
let completed = false; // boolean to track if task is done
if (completed) {
  console.log("Task marked complete!");
} else {
  console.log("Reminder: Don’t forget to finish your task!");
}

// 4. Building Arrays
// Purpose: Store multiple tasks in an array
let tasks = ["Do laundry", "Take out the trash", "Cook dinner"];
console.log("Today's tasks:", tasks);

// 5. Using Arrays
// Purpose: Loop through array to list all tasks
for (let i = 0; i < tasks.length; i++) {
  console.log("Task " + (i + 1) + ": " + tasks[i]);
}

// 6. Creating and Using Objects
// Purpose: Represent a task as an object with properties
let task = {
  name: "Take out the trash",
  completed: false
};

// Update status to mark task as done
task.completed = true;

// Log updated status
console.log(`${task.name} completed? ${task.completed}`);
