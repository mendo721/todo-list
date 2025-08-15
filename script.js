const taskInput = document.getElementById("taskInput"); // El campo de texto
const addBtn = document.getElementById("addBtn");       // El botón "Agregar"
const taskList = document.getElementById("taskList");   // La lista <ul>

// 2. Creamos un array para guardar las tareas
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
