// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

// Variables
let amigos = [];

// Función para agregar un amigo a la lista
function agregarAmigo() {
  let nombre = document.getElementById("amigo").value;
  // Alerta si  el campo está vacío
  if (nombre === "") {
    alert("Por favor, inserte un nombre.");
    return;
  }
  amigos.push(nombre);

  // Limpiar campo de entrada
  document.getElementById("amigo").value = "";

  mostrarAmigos(); // Actualizar la lista de amigos en la interfaz
}

// Función para mostrar la lista de amigos
function mostrarAmigos() {
  let listaAmigos = document.getElementById("listaAmigos");
  listaAmigos.innerHTML = ""; // Limpiar la lista antes de mostrar para evitar duplicados cuando se agrega un nuevo amigo
  amigos.forEach(function (element) {
    // Recorrer la lista de amigos y mostrarlos
    let li = document.createElement("li"); // Crear un nuevo elemento de lista
    li.textContent = element; // Asignar el nombre del amigo al elemento de lista
    listaAmigos.appendChild(li); // Agregar cada amigo a la lista
  });
}

function sortearAmigo() {
  if (amigos.length === 0) {
    alert(
      "La lista de amigos está vacía. Por favor, agregue al menos un amigo."
    );
    return;
  } else {
    let resultado = document.getElementById("resultado");
    resultado.innerHTML = ""; // Limpiar el resultado antes de mostrar un nuevo amigo sorteado
    let indiceAletorio = Math.floor(Math.random() * amigos.length);
    let amigoSorteado = amigos[indiceAletorio];
    resultado.textContent = "El amigo sorteado es: " + amigoSorteado;
  }

  let indiceAletorio = Math.floor(Math.random() * amigos.length); // Generar un índice aleatorio para la lista de amigos
  let amigoSorteado = amigos[indiceAletorio]; // Obtener el amigo en el índice aleatorio
}
