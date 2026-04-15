export class PiezaGeometrica {
    #id;
    #nombre;
    #forma;
    #color;
    #posX;
    #posY;
    #ancho;
    #alto;

    constructor(id, nombre, forma, color, ancho, alto) {
        this.#id     = id;
        this.#nombre = nombre;
        this.#forma  = forma;
        this.#color  = color;
        this.#ancho  = ancho;
        this.#alto   = alto;
        this.#posX   = 0;
        this.#posY   = 0;
    }

    getId()     { return this.#id; }
    getNombre() { return this.#nombre; }
    getForma()  { return this.#forma; }
    getColor()  { return this.#color; }
    getPosX()   { return this.#posX; }
    getPosY()   { return this.#posY; }
    getAncho()  { return this.#ancho; }
    getAlto()   { return this.#alto; }

    setPosicion(x, y) {
        this.#posX = x;
        this.#posY = y;
    }

    // Método base - las subclases pueden sobrescribirlo
    validarEncaje(figuraObjetivo, todasLasFiguras) {
        return true;
    }

    dibujar(ctx, x, y, escala = 1) {
        ctx.save();
        const w = this.#ancho * escala;
        const h = this.#alto  * escala;

        ctx.shadowBlur  = 0;
        ctx.lineWidth   = 2;
        ctx.strokeStyle = '#333';

        switch(this.#forma) {
            case 'circulo':
                ctx.beginPath();
                ctx.arc(x + w/2, y + h/2, w/2, 0, Math.PI * 2);
                ctx.fillStyle = this.#color;
                ctx.fill();
                ctx.stroke();
                break;
            case 'cuadrado':
            case 'rectangulo':
                ctx.fillStyle = this.#color;
                ctx.fillRect(x, y, w, h);
                ctx.strokeRect(x, y, w, h);
                break;
            case 'triangulo':
                ctx.beginPath();
                ctx.moveTo(x + w/2, y);
                ctx.lineTo(x + w,   y + h);
                ctx.lineTo(x,       y + h);
                ctx.closePath();
                ctx.fillStyle = this.#color;
                ctx.fill();
                ctx.stroke();
                break;
            case 'pentagono':
                ctx.beginPath();
                for (let i = 0; i < 5; i++) {
                    const angle = (i * 2 * Math.PI / 5) - Math.PI / 2;
                    const px = x + w/2 + (w/2) * Math.cos(angle);
                    const py = y + h/2 + (h/2) * Math.sin(angle);
                    i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                }
                ctx.closePath();
                ctx.fillStyle = this.#color;
                ctx.fill();
                ctx.stroke();
                break;
            case 'estrella':
                ctx.beginPath();
                for (let i = 0; i < 10; i++) {
                    const angle  = (i * Math.PI / 5) - Math.PI / 2;
                    const radius = i % 2 === 0 ? w/2 : w/4;
                    const px = x + w/2 + radius * Math.cos(angle);
                    const py = y + h/2 + radius * Math.sin(angle);
                    i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                }
                ctx.closePath();
                ctx.fillStyle = this.#color;
                ctx.fill();
                ctx.stroke();
                break;
            case 'corazon':
                ctx.beginPath();
                ctx.moveTo(x + w/2, y + h * 0.85);
                ctx.bezierCurveTo(x,       y + h * 0.5, x,       y + h * 0.1, x + w/2, y + h * 0.35);
                ctx.bezierCurveTo(x + w,   y + h * 0.1, x + w,   y + h * 0.5, x + w/2, y + h * 0.85);
                ctx.closePath();
                ctx.fillStyle = this.#color;
                ctx.fill();
                ctx.stroke();
                break;
            case 'rombo':
                ctx.beginPath();
                ctx.moveTo(x + w/2, y);
                ctx.lineTo(x + w,   y + h/2);
                ctx.lineTo(x + w/2, y + h);
                ctx.lineTo(x,       y + h/2);
                ctx.closePath();
                ctx.fillStyle = this.#color;
                ctx.fill();
                ctx.stroke();
                break;
        }
        ctx.restore();
    }

    // ✅ Detección exacta por forma
    contienePunto(px, py, escala = 1) {
        const x = this.#posX;
        const y = this.#posY;
        const w = this.#ancho * escala;
        const h = this.#alto  * escala;

        if (this.#forma === 'circulo') {
            const cx = x + w / 2;
            const cy = y + h / 2;
            const r  = w / 2;
            return Math.hypot(px - cx, py - cy) <= r;
        }

        return (px >= x && px <= x + w && py >= y && py <= y + h);
    }

    colisionaCon(otra, escala = 1) {
        const x1 = this.#posX;
        const y1 = this.#posY;
        const w1 = this.#ancho * escala;
        const h1 = this.#alto  * escala;

        const x2 = otra.getPosX();
        const y2 = otra.getPosY();
        const w2 = otra.getAncho() * escala;
        const h2 = otra.getAlto()  * escala;

        return !(x1 + w1 <= x2 || x2 + w2 <= x1 || y1 + h1 <= y2 || y2 + h2 <= y1);
    }
}