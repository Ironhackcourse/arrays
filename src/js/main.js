let pasajeros = [
  "John Jacob Astor",
  "Margaret Brown",
  "Thomas Andrews",
  "Benjamin Guggenheim",
  "Isidor Straus",
  "Cosmo Duff-Gordon",
  "Lady Duff-Gordon",
  "Arthur Rostron",
  "Millvina Dean",
  "Archibald Gracie",
  "Charles Lightoller",
  "Edward John Smith",
];

function actualizarLista() {
  const listaUl = document.getElementById("lista-pasajeros");
  listaUl.innerHTML = "";

  for (let i = 0; i < pasajeros.length; i++) {
    const li = document.createElement("li");
    li.textContent = pasajeros[i];
    listaUl.appendChild(li);
  }
}

actualizarLista();

function eliminarPasajero() {
  if (pasajeros.length >= 2) {
    let pas1 = pasajeros.pop();
    let pas2 = pasajeros.pop();
    actualizarLista();

    document.getElementById("mensaje-titanic").textContent =
      "Se han dado de baja: " + pas1 + " y " + pas2;
  } else {
    alert("No quedan suficientes pasajeros para dar de baja.");
  }
}

function agregarPasajero() {
  let nuevosPasajeros = ["Jack Dawson", "Rose DeWitt Bukater"];
  pasajeros.push(...nuevosPasajeros);
  actualizarLista();
  document.getElementById("mensaje-titanic").textContent =
    "Se han agregado: " + nuevosPasajeros.join(" y ");
  document.getElementById("mensaje-titanic").style.color = "#27ae60";
}

function sustituirPasajero() {
  if (pasajeros.length > 1) {
    let pasajeroEnfermo = pasajeros[1];
    pasajeros[1] = "Fabrizio De Rossi";
    actualizarLista();
    document.getElementById("mensaje-titanic").textContent =
      "Se ha sustituido: " + pasajeroEnfermo + " por Fabrizio De Rossi";
    document.getElementById("mensaje-titanic").style.color = "#2980b9";
  } else {
    alert("No hay pasajeros para sustituir.");
  }
}

function buscarPasajero() {
  let nombreBuscado = document.getElementById("nombre-pasajero").value.trim();
  let encontrado = pasajeros.includes(nombreBuscado);
  let posicion = pasajeros.indexOf(nombreBuscado);
  document.getElementById("mensaje-titanic").textContent = encontrado
    ? "Pasajero encontrado en la posición " + posicion + "."
    : "Pasajero no encontrado.";
  document.getElementById("mensaje-titanic").style.color = encontrado
    ? "#27ae60"
    : "#e74c3c";
}

function zarBarco() {
  document.getElementById("mensaje-titanic").textContent =
    "El Titanic ha zarpado con " + pasajeros.length + " pasajeros a bordo.";
  document.getElementById("mensaje-titanic").style.color = "#2c3e50";
  const botones = document.querySelectorAll("button");

  for (let i = 0; i < pasajeros.length; i++) {
    botones[i].disabled = true;
    botones[i].style.backgroundColor = "#bdc3c7";
  }

//   botones.forEach((btn) => (btn.disabled = true));
//   botones.forEach((btn) => (btn.style.backgroundColor = "#bdc3c7"));
}

