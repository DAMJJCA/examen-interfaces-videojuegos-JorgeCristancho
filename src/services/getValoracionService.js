import { valoraciones } from "../info.js";

export function getValoracion(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const v = valoraciones.find(x => x.id === id);
      if (v) resolve(v.puntuacion);
      else reject(`La valoración del juego con id ${id} no existe`);
    }, 900);
  });
}