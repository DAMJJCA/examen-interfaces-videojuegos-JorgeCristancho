import { juegos } from "../info.js";

export function getJuegosPorPlataforma(plataforma) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const juegosFiltrados = juegos.filter(j => j.plataforma === plataforma);
      if (juegosFiltrados.length > 0) resolve(juegosFiltrados);
      else reject(`No hay juegos disponibles para la plataforma ${plataforma}`);
    }, 1000);
  });
}