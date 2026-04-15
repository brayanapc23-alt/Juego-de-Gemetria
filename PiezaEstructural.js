import { PiezaGeometrica } from './PiezaGeometrica.js';

export class PiezaEstructural extends PiezaGeometrica {
    #requiereSoporte;
    #nivelDesbloqueo;

    constructor(id, nombre, forma, color, ancho, alto, requiereSoporte, nivelDesbloqueo) {
        super(id, nombre, forma, color, ancho, alto);
        this.#requiereSoporte = requiereSoporte;
        this.#nivelDesbloqueo = nivelDesbloqueo;
    }

    getNivelDesbloqueo() { return this.#nivelDesbloqueo; }
    getRequiereSoporte() { return this.#requiereSoporte; }

    validarEncaje(figuraObjetivo, todasLasFiguras) {
        return true;
    }
}