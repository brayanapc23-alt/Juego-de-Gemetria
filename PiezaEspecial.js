import { PiezaGeometrica } from './PiezaGeometrica.js';

export class PiezaEspecical extends PiezaGeometrica {
    #efectoEspecial;
    #nivelDesbloqueo;

    constructor(id, nombre, forma, color, ancho, alto, efectoEspecial, nivelDesbloqueo) {
        super(id, nombre, forma, color, ancho, alto);
        this.#efectoEspecial = efectoEspecial;
        this.#nivelDesbloqueo = nivelDesbloqueo;
    }

    getNivelDesbloqueo() { return this.#nivelDesbloqueo; }
    getEfectoEspecial()  { return this.#efectoEspecial; }

    validarEncaje(figuraObjetivo, todasLasFiguras) {
        return true;
    }
}