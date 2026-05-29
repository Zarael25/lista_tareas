const tareaInput = document.getElementById("tareaInput");
const agregarBtn = document.getElementById("agregarBtn");
const listaTareas = document.getElementById("listaTareas");

function agregarTarea() {
  const textoTarea = tareaInput.value.trim();

  if (textoTarea === "") {
    alert("Por favor, escribe una tarea.");
    return;
  }

  const item = document.createElement("li");

  const texto = document.createElement("span");
  texto.textContent = textoTarea;

  const botonEliminar = document.createElement("button");
  botonEliminar.textContent = "Eliminar";

  botonEliminar.addEventListener("click", function () {
    item.remove();
  });

  item.appendChild(texto);
  item.appendChild(botonEliminar);

  listaTareas.appendChild(item);

  tareaInput.value = "";
  tareaInput.focus();
}

agregarBtn.addEventListener("click", agregarTarea);

tareaInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    agregarTarea();
  }
});