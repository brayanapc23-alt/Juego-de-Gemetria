export class FiguraObjetivo {
    #nombre;
    #piezasRequeridas;
    #descripcion;

    constructor(nombre, piezasRequeridas, descripcion) {
        this.#nombre           = nombre;
        this.#piezasRequeridas = piezasRequeridas;
        this.#descripcion      = descripcion;
    }

    getNombre()           { return this.#nombre; }
    getDescripcion()      { return this.#descripcion; }
    getPiezasRequeridas() { return this.#piezasRequeridas; }

    verificarCompletado(piezasConstruidas) {
        for (const req of this.#piezasRequeridas) {
            const cantidad = piezasConstruidas.filter(
                p => p.getForma() === req.forma
            ).length;
            if (cantidad < req.cantidad) return false;
        }
        return true;
    }

    getProgreso(piezasConstruidas) {
        let totalRequerido = 0;
        let totalColocado  = 0;
        for (const req of this.#piezasRequeridas) {
            totalRequerido += req.cantidad;
            const colocado = piezasConstruidas.filter(
                p => p.getForma() === req.forma
            ).length;
            totalColocado += Math.min(colocado, req.cantidad);
        }
        return totalRequerido === 0
            ? 0
            : Math.round((totalColocado / totalRequerido) * 100);
    }
}