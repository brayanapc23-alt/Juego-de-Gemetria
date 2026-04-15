import { PiezaGeometrica } from './PiezaGeometrica.js';

export class PiezaDecorativa extends PiezaGeometrica {
    #tipoDecoracion;
    #nivelDesbloqueo;

    constructor(id, nombre, forma, color, ancho, alto, tipoDecoracion, nivelDesbloqueo) {
        super(id, nombre, forma, color, ancho, alto);
        this.#tipoDecoracion = tipoDecoracion;
        this.#nivelDesbloqueo = nivelDesbloqueo;
    }

    getNivelDesbloqueo()  { return this.#nivelDesbloqueo; }
    getTipoDecorativo()   { return this.#tipoDecoracion; }

    validarEncaje(figuraObjetivo, todasLasFiguras) {
        return true;
    }
}