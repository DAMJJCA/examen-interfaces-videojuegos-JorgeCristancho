import { getJuego } from "services/getJuegoService.js";
import { getValoracion } from "services/getValoracionService.js";
import { getJuegosPorPlataforma } from "services/GetjuegosPorPlataformaService.js";

const salida = document.getElementById("salida");

const btnId = document.getElementById("btn-id");
const btnPlataforma = document.getElementById("btn-plataforma");
const btnIdValoracion = document.getElementById("btn-id-valoracion");

// 1) then/catch
btnId.addEventListener("click", () => {
  const id = Number(prompt("Introduce el ID del juego (1-12):"));
  if (isNaN(id)) return salida.innerHTML = "<p>Debes introducir un número</p>";

  getJuego(id)
    .then(j => {
      salida.innerHTML = `
        <h4>Juego encontrado:</h4>
        <p>ID: ${j.id}</p>
        <p>Título: ${j.titulo}</p>
        <p>Plataforma: ${j.plataforma}</p>
      `;
    })
    .catch(err => salida.innerHTML = `<p>${err}</p>`);
});

// 2) Promise.all
btnIdValoracion.addEventListener("click", () => {
  const id = Number(prompt("Introduce el ID del juego (1-12):"));
  if (isNaN(id)) return salida.innerHTML = "<p>Debes introducir un número</p>";

  Promise.all([getJuego(id), getValoracion(id)])
    .then(([juego, puntuacion]) => {
      salida.innerHTML = `
        <h4>Juego y valoración:</h4>
        <p>${juego.titulo} (${juego.plataforma})</p>
        <p>Puntuación: ${puntuacion} / 10</p>
      `;
    })
    .catch(err => salida.innerHTML = `<p>${err}</p>`);
});

// 3) async/await
btnPlataforma.addEventListener("click", async () => {
  const plataforma = prompt("PC, PlayStation, Xbox o Nintendo Switch:");
  const resultado = await getJuegosPorPlataforma(plataforma);

  if (resultado.length === 0) {
    salida.innerHTML = `<p>No hay juegos para esta plataforma</p>`;
    return;
  }

  salida.innerHTML = `
    <h4>Juegos para ${plataforma}:</h4>
    <ul>
      ${resultado.map(j => `<li>${j.id} - ${j.titulo}</li>`).join("")}
    </ul>
  `;
});
