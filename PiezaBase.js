import { PiezaGeometrica } from './PiezaGeometrica.js';

export class PiezaBase extends PiezaGeometrica {
    #nivelDesbloqueo;

    constructor(id, nombre, forma, color, ancho, alto, nivelDesbloqueo) {
        super(id, nombre, forma, color, ancho, alto);
        this.#nivelDesbloqueo = nivelDesbloqueo;
    }

    getNivelDesbloqueo() { return this.#nivelDesbloqueo; }

    //metodo base
    validarEncaje(figuraObjetivo, todasLasFiguras) {
        return true;
    }
}