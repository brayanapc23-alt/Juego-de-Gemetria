export class ProblemaMatematico {
    #nivel; #tema; #enunciado; #formula; #formulaSVG; #respuestaCorrecta; #figuraRelacionada;

    constructor(nivel, tema, enunciado, formula, formulaSVG, respuestaCorrecta, figuraRelacionada){
        this.#nivel             = nivel;
        this.#tema              = tema;
        this.#enunciado         = enunciado;
        this.#formula           = formula;
        this.#formulaSVG        = formulaSVG;
        this.#respuestaCorrecta = respuestaCorrecta;
        this.#figuraRelacionada = figuraRelacionada;
    }

    getNivel()             { return this.#nivel; }
    getTema()              { return this.#tema; }
    getEnunciado()         { return this.#enunciado; }
    getFormula()           { return this.#formula; }
    getFormulaSVG()        { return this.#formulaSVG; }
    getRespuestaCorrecta() { return this.#respuestaCorrecta; }
    getFiguraRelacionada() { return this.#figuraRelacionada; }

    verificarRespuesta(respuesta){
        const rt = String(respuesta).trim().toLowerCase();
        const ct = String(this.#respuestaCorrecta).trim().toLowerCase();
        if (rt === ct) return true;
        const nr = parseFloat(respuesta), nc = parseFloat(this.#respuestaCorrecta);
        if (!isNaN(nr) && !isNaN(nc)) return Math.abs(nr - nc) < 0.1;
        return false;
    }
}
const FP = 'assets/Formulas/';
const PP = 'assets/';
function imgP(forma)   { return `<img src="${PP}${forma}.svg" style="width:110px;height:110px;border-radius:10px;background:#2c1e12;padding:5px;">`; }
function imgF(archivo) { return `<img src="${FP}${archivo}"  style="width:110px;height:110px;border-radius:10px;background:#2c1e12;padding:5px;">`; }
function r1(n)  { return Math.round(n * 10)  / 10; }
function r2(n)  { return Math.round(n * 100) / 100; }
function rand(min, max, dif = 1){
    const escalas = { 1: [1, 0.5], 2: [1.2, 0.8], 3: [1.5, 1] };
    const [kMin, kMax] = escalas[dif] || [1, 1];
    const lo = Math.round(min * kMin);
    const hi = Math.round(max * kMax);
    return Math.floor(Math.random() * (hi - lo + 1)) + lo;
}
export function generarProblemaDinamico(piezasConstruidas, nivel, dificultad = 1){
    const fig = {
        cuadrados:   piezasConstruidas.filter(p => p.getForma() === 'cuadrado'),
        rectangulos: piezasConstruidas.filter(p => p.getForma() === 'rectangulo'),
        circulos:    piezasConstruidas.filter(p => p.getForma() === 'circulo'),
        triangulos:  piezasConstruidas.filter(p => p.getForma() === 'triangulo'),
        pentagonos:  piezasConstruidas.filter(p => p.getForma() === 'pentagono'),
        estrellas:   piezasConstruidas.filter(p => p.getForma() === 'estrella'),
        corazones:   piezasConstruidas.filter(p => p.getForma() === 'corazon'),
    };
    const bancos = {
        1: [
            () => area_cuadrado(fig, dificultad),
            () => perimetro_cuadrado(fig, dificultad),
            () => area_triangulo(fig, dificultad),
            () => perimetro_triangulo(fig, dificultad),
            () => pintura_pared(fig, dificultad),
            () => cerco_terreno(fig, dificultad),
            () => losetas_piso(fig, dificultad),
        ],
        2: [
            () => area_rectangulo(fig, dificultad),
            () => perimetro_rectangulo(fig, dificultad),
            () => area_circulo(fig, dificultad),
            () => perimetro_circulo(fig, dificultad),
            () => costo_vidrio(fig, dificultad),
            () => costo_marco(fig, dificultad),
            () => area_combinada(fig, dificultad),
            () => baldosas(fig, dificultad),
        ],
        3: [
            () => vol_prisma_rect(fig, dificultad),
            () => vol_prisma_tri(fig, dificultad),
            () => area_total_prisma(fig, dificultad),
            () => escala_plano(fig, dificultad),
            () => costo_pintura_col(fig, dificultad),
            () => costo_concreto(fig, dificultad),
            () => area_total_construccion(fig),
        ],
        4: [
            () => area_pentagono(fig, dificultad),
            () => area_estrella(fig, dificultad),
            () => proporciones(fig, dificultad),
            () => semejanza(fig, dificultad),
            () => escala_arq(fig, dificultad),
            () => pitagoras(fig, dificultad),
            () => poligono_regular(fig, dificultad),
        ],
        5: [
            () => area_compuesta(fig, dificultad),
            () => traslacion(dificultad),
            () => rotacion(),
            () => reflexion(),
            () => distancia_puntos(dificultad),
            () => punto_medio(dificultad),
            () => escala_areas(fig, dificultad),
        ],
    };

    const familias = bancos[nivel] || bancos[1];
    return familias[Math.floor(Math.random() * familias.length)]();
}
// NIVEL 1
function area_cuadrado({cuadrados}, d){
    const lado = cuadrados.length ? cuadrados[0].getAncho() : rand(40, 90, d);
    const area = lado * lado;
    return new ProblemaMatematico(1, `📐 Área del Cuadrado`,
        `Tu cuadrado tiene lado <strong>${lado} cm</strong>.<br>¿Cuántos cm² necesitas para cubrirlo?`,
        `A = lado²`,
        imgP('cuadrado'), area, 'Cuadrado');
}
function perimetro_cuadrado({cuadrados}, d){
    const lado = cuadrados.length ? cuadrados[0].getAncho() : rand(40, 90, d);
    const p    = 4 * lado;
    return new ProblemaMatematico(1, `🔲 Perímetro del Cuadrado`,
        `Colocas un borde alrededor de tu cuadrado de lado <strong>${lado} cm</strong>.<br>¿Cuántos cm de borde necesitas?`,
        `P = 4 × lado`,
        imgF('formulas_area_perimetro.svg'), p, 'Cuadrado');
}
function area_triangulo({triangulos}, d){
    const b = triangulos.length ? triangulos[0].getAncho() : rand(50, 100, d);
    const h = triangulos.length ? triangulos[0].getAlto()  : rand(40, 80, d);
    const a = r1((b * h) / 2);
    return new ProblemaMatematico(1, `📐 Área del Triángulo`,
        `Base <strong>${b} cm</strong>, altura <strong>${h} cm</strong>.<br>¿Cuál es su área?`,
        `A = (base × altura) / 2`,
        imgP('triangulo'), a, 'Triángulo');
}
function perimetro_triangulo({triangulos}, d){
    const b = triangulos.length ? triangulos[0].getAncho() : rand(50, 100, d);
    const a = r1(b * 0.9);
    const p = r1(2 * a + b);
    return new ProblemaMatematico(1, `🔺 Perímetro del Triángulo`,
        `Triángulo isósceles: base <strong>${b} cm</strong>, lados iguales <strong>${a} cm</strong>.<br>¿Cuánto mide su perímetro?`,
        `P = 2 × lado + base`,
        imgF('formulas_area_perimetro.svg'), p, 'Triángulo');
}
function pintura_pared({cuadrados}, d){
    const lado   = cuadrados.length ? cuadrados[0].getAncho() : rand(40, 90, d);
    const precio = rand(2, 6, d);
    const area   = lado * lado;
    const costo  = area * precio;
    return new ProblemaMatematico(1, `🎨 Costo de Pintura`,
        `Pared cuadrada de <strong>${lado} cm</strong> de lado. Pintar cuesta <strong>Q${precio}/cm²</strong>.<br>¿Cuánto cuesta pintarla?`,
        `Costo = área × precio por cm²`,
        imgP('cuadrado'), costo, 'Aplicación');
}
function cerco_terreno({cuadrados}, d){
    const lado   = cuadrados.length ? cuadrados[0].getAncho() : rand(50, 100, d);
    const precio = rand(3, 9, d);
    const p      = 4 * lado;
    const costo  = p * precio;
    return new ProblemaMatematico(1, `🏗️ Costo del Cerco`,
        `Terreno cuadrado de <strong>${lado} cm</strong>. Cerco a <strong>Q${precio}/cm</strong>.<br>¿Cuánto cuesta cercarlo?`,
        `Costo = perímetro × precio por cm`,
        imgP('cuadrado'), costo, 'Aplicación');
}
function losetas_piso({cuadrados}, d){
    const ladoPiso = cuadrados.length ? cuadrados[0].getAncho() : rand(60, 120, d);
    const ladoLos  = rand(5, 12, d);
    const cant     = Math.ceil((ladoPiso * ladoPiso) / (ladoLos * ladoLos));
    return new ProblemaMatematico(1, `🪵 Losetas para el Piso`,
        `Piso cuadrado <strong>${ladoPiso} cm</strong>. Losetas de <strong>${ladoLos}×${ladoLos} cm</strong>.<br>¿Cuántas losetas necesitas?`,
        `Cantidad = área del piso / área de loseta`,
        imgP('cuadrado'), cant, 'Aplicación');
}
// NIVEL 2
function area_rectangulo({rectangulos}, d){
    const b = rectangulos.length ? rectangulos[0].getAncho() : rand(60, 120, d);
    const h = rectangulos.length ? rectangulos[0].getAlto()  : rand(35, 70, d);
    const a = b * h;
    return new ProblemaMatematico(2, `📐 Área del Rectángulo`,
        `Base <strong>${b} cm</strong>, altura <strong>${h} cm</strong>.<br>¿Cuál es su área?`,
        `A = base × altura`,
        imgP('rectangulo'), a, 'Rectángulo');
}
function perimetro_rectangulo({rectangulos}, d){
    const b = rectangulos.length ? rectangulos[0].getAncho() : rand(60, 120, d);
    const h = rectangulos.length ? rectangulos[0].getAlto()  : rand(35, 70, d);
    const p = 2 * (b + h);
    return new ProblemaMatematico(2, `🔲 Perímetro del Rectángulo`,
        `Ventana de <strong>${b}×${h} cm</strong>.<br>¿Cuánto mide el marco que la rodea?`,
        `P = 2 × (base + altura)`,
        imgF('formulas_area_perimetro.svg'), p, 'Rectángulo');
}
function area_circulo({circulos}, d){
    const r = circulos.length ? Math.round(circulos[0].getAncho()/2) : rand(20, 50, d);
    const a = r1(Math.PI * r * r);
    return new ProblemaMatematico(2, `⭕ Área del Círculo`,
        `Radio <strong>${r} cm</strong> (π ≈ 3.14).<br>¿Cuánto vidrio necesitas?`,
        `A = π × r²`,
        imgP('circulo'), a, 'Círculo');
}
function perimetro_circulo({circulos}, d){
    const r = circulos.length ? Math.round(circulos[0].getAncho()/2) : rand(20, 50, d);
    const p = r1(2 * Math.PI * r);
    return new ProblemaMatematico(2, `⭕ Circunferencia`,
        `Radio <strong>${r} cm</strong>.<br>¿Cuánto mide la circunferencia?`,
        `C = 2 × π × r`,
        imgP('circulo'), p, 'Círculo');
}
function costo_vidrio({rectangulos}, d){
    const a = rectangulos.length ? rectangulos[0].getAncho() : rand(50, 100, d);
    const h = rectangulos.length ? rectangulos[0].getAlto()  : rand(30, 60, d);
    const precio = rand(2, 7, d);
    const costo  = a * h * precio;
    return new ProblemaMatematico(2, `🪟 Costo del Vidrio`,
        `Ventana <strong>${a}×${h} cm</strong>. Vidrio a <strong>Q${precio}/cm²</strong>.<br>¿Cuánto cuesta?`,
        `Costo = base × altura × precio por cm²`,
        imgP('rectangulo'), costo, 'Aplicación');
}
function costo_marco({rectangulos}, d){
    const a = rectangulos.length ? rectangulos[0].getAncho() : rand(50, 100, d);
    const h = rectangulos.length ? rectangulos[0].getAlto()  : rand(30, 60, d);
    const precio = rand(4, 10, d);
    const costo  = 2*(a+h) * precio;
    return new ProblemaMatematico(2, `🪟 Costo del Marco`,
        `Ventana <strong>${a}×${h} cm</strong>. Marco a <strong>Q${precio}/cm</strong>.<br>¿Cuánto cuesta el marco?`,
        `Costo = perímetro × precio por cm`,
        imgP('rectangulo'), costo, 'Aplicación');
}
function area_combinada({rectangulos, triangulos}, d){
    const b  = rectangulos.length ? rectangulos[0].getAncho() : rand(60, 100, d);
    const hR = rectangulos.length ? rectangulos[0].getAlto()  : rand(35, 60, d);
    const hT = triangulos.length  ? triangulos[0].getAlto()   : rand(30, 60, d);
    const aR = b * hR, aT = r1((b * hT)/2), tot = r1(aR + aT);
    return new ProblemaMatematico(2, `🏠 Área Total Fachada`,
        `Pared rectangular <strong>${b}×${hR} cm</strong> + techo triangular base <strong>${b} cm</strong>, altura <strong>${hT} cm</strong>.<br>¿Área total?`,
        `A total = área rectángulo + área triángulo`,
        imgF('formulas_area_perimetro.svg'), tot, 'Combinada');
}
function baldosas({rectangulos}, d){
    const a = rectangulos.length ? rectangulos[0].getAncho() : rand(60, 120, d);
    const h = rectangulos.length ? rectangulos[0].getAlto()  : rand(40, 80, d);
    const l = rand(5, 12, d);
    const cant = Math.ceil((a*h)/(l*l));
    return new ProblemaMatematico(2, `🪵 Baldosas`,
        `Habitación <strong>${a}×${h} cm</strong>. Baldosas de <strong>${l}×${l} cm</strong>.<br>¿Cuántas necesitas?`,
        `Cantidad = área habitación / área baldosa`,
        imgP('rectangulo'), cant, 'Aplicación');
}
// NIVEL 3
function vol_prisma_rect({rectangulos}, d){
    const a = rectangulos.length ? rectangulos[0].getAncho() : rand(25, 60, d);
    const h = rectangulos.length ? rectangulos[0].getAlto()  : rand(60, 120, d);
    const c = rand(20, 50, d);
    const v = a * c * h;
    return new ProblemaMatematico(3, `📦 Volumen Prisma Rectangular`,
        `Columna de base <strong>${a}×${c} cm</strong> y altura <strong>${h} cm</strong>.<br>¿Cuánto concreto necesitas? (cm³)`,
        `V = largo × ancho × altura`,
        imgF('formulas_volumenes.svg'), v, 'Prisma');
}
function vol_prisma_tri({triangulos}, d){
    const b  = triangulos.length ? triangulos[0].getAncho() : rand(40, 80, d);
    const hB = triangulos.length ? triangulos[0].getAlto()  : rand(35, 70, d);
    const h  = rand(50, 110, d);
    const v  = r1(((b*hB)/2) * h);
    return new ProblemaMatematico(3, `🔺 Volumen Prisma Triangular`,
        `Viga triangular: base <strong>${b} cm</strong>, sección <strong>${hB} cm</strong>, largo <strong>${h} cm</strong>.<br>¿Volumen?`,
        `V = (base × altura / 2) × largo`,
        imgF('formulas_volumenes.svg'), v, 'Prisma Tri');
}
function area_total_prisma({rectangulos}, d){
    const a = rectangulos.length ? rectangulos[0].getAncho() : rand(25, 60, d);
    const h = rectangulos.length ? rectangulos[0].getAlto()  : rand(60, 120, d);
    const c = rand(20, 50, d);
    const al = 2*(a+c)*h, ab = 2*a*c, at = al+ab;
    return new ProblemaMatematico(3, `📐 Área Total del Prisma`,
        `Columna <strong>${a}×${c} cm</strong> base, <strong>${h} cm</strong> altura.<br>¿Cuánta superficie total hay que recubrir?`,
        `AT = área lateral + 2 × área base`,
        imgF('formulas_volumenes.svg'), at, 'Área Total');
}
function escala_plano({cuadrados, rectangulos}, d){
    const factor = rand(2, 6, d);
    const orig   = cuadrados.length ? cuadrados[0].getAncho() : rectangulos.length ? rectangulos[0].getAncho() : rand(40, 80, d);
    const nueva  = orig * factor;
    return new ProblemaMatematico(3, `🗺️ Escala del Plano 1:${factor}`,
        `En el plano tu figura mide <strong>${orig} cm</strong>. Escala <strong>1:${factor}</strong>.<br>¿Cuánto mide en la realidad?`,
        `Medida real = medida plano × factor de escala`,
        imgF('formulas_transformaciones_escalas.svg'), nueva, 'Escala');
}
function costo_pintura_col({rectangulos}, d){
    const a = rectangulos.length ? rectangulos[0].getAncho() : rand(25, 50, d);
    const h = rectangulos.length ? rectangulos[0].getAlto()  : rand(60, 120, d);
    const c = rand(20, 50, d);
    const al     = 2*(a+c)*h;
    const precio = rand(2, 6, d);
    const costo  = al * precio;
    return new ProblemaMatematico(3, `🎨 Pintar la Columna`,
        `Columna <strong>${a}×${c} cm</strong> base, <strong>${h} cm</strong> altura. Pintura a <strong>Q${precio}/cm²</strong>.<br>¿Costo total lateral?`,
        `Costo = área lateral × precio por cm²`,
        imgP('rectangulo'), costo, 'Aplicación');
}
function costo_concreto({rectangulos}, d){
    const l = rectangulos.length ? rectangulos[0].getAncho() : rand(25, 55, d);
    const h = rectangulos.length ? rectangulos[0].getAlto()  : rand(70, 130, d);
    const precio = rand(1, 4, d);
    const costo  = l * l * h * precio;
    return new ProblemaMatematico(3, `🏗️ Concreto de la Columna`,
        `Columna cuadrada <strong>${l}×${l} cm</strong>, altura <strong>${h} cm</strong>. Concreto a <strong>Q${precio}/cm³</strong>.<br>¿Costo?`,
        `Costo = volumen × precio por cm³`,
        imgP('rectangulo'), costo, 'Aplicación');
}
function area_total_construccion({cuadrados, rectangulos, triangulos, circulos}){
    let total = 0, partes = [];
    cuadrados.forEach  (c => { const a = c.getAncho()*c.getAncho();        total+=a; partes.push(`Cuad. ${a}`); });
    rectangulos.forEach(r => { const a = r.getAncho()*r.getAlto();          total+=a; partes.push(`Rect. ${a}`); });
    triangulos.forEach (t => { const a = r1((t.getAncho()*t.getAlto())/2); total+=a; partes.push(`Tri. ${a}`);  });
    circulos.forEach   (c => { const a = r1(Math.PI*(c.getAncho()/2)**2);  total+=a; partes.push(`Circ. ${a}`); });
    if (!partes.length){ total=3025+1312.5; partes=['Cuad. 3025','Tri. 1312.5']; }
    total = r1(total);
    return new ProblemaMatematico(3, `🏛️ Área Total Construcción`,
        `Tu obra tiene: <em>${partes.join(' · ')}</em> cm².<br>¿Área total?`,
        `Área total = suma de todas las áreas individuales`,
        imgF('formulas_area_perimetro.svg'), total, 'Construcción');
}
// NIVEL 4
function area_pentagono({pentagonos}, d){
    const lado = pentagonos.length ? pentagonos[0].getAncho() : rand(30, 70, d);
    const apot = r1(lado * 0.688);
    const area = r1((5*lado*apot)/2);
    return new ProblemaMatematico(4, `⬠ Área del Pentágono`,
        `Lado <strong>${lado} cm</strong>, apotema <strong>${apot} cm</strong>.<br>¿Cuál es su área?`,
        `A = (5 × lado × apotema) / 2`,
        imgP('pentagono'), area, 'Pentágono');
}
function area_estrella({estrellas}, d){
    const b = estrellas.length ? r1(estrellas[0].getAncho()*0.34) : rand(12, 22, d);
    const h = estrellas.length ? r1(estrellas[0].getAlto() *0.44) : rand(16, 28, d);
    const a = r1(10*(b*h/2));
    return new ProblemaMatematico(4, `⭐ Área de la Estrella`,
        `10 triángulos de base <strong>${b} cm</strong> y altura <strong>${h} cm</strong>.<br>¿Área total de la estrella?`,
        `A = 10 × (base × altura / 2)`,
        imgP('estrella'), a, 'Estrella');
}
function proporciones({rectangulos, cuadrados}, d){
    const base = rectangulos.length ? rectangulos[0].getAncho() : rand(60, 120, d);
    const lado = cuadrados.length   ? cuadrados[0].getAncho()   : rand(40, 80, d);
    const prop = r2(base/lado);
    return new ProblemaMatematico(4, `⚖️ Razón de Proporcionalidad`,
        `Rectángulo ancho <strong>${base} cm</strong>, cuadrado lado <strong>${lado} cm</strong>.<br>¿Cuál es la razón k? (2 decimales)`,
        `k = medida A / medida B`,
        imgF('formulas_proporciones_semejanza.svg'), prop, 'Proporción');
}
function semejanza({triangulos}, d){
    const base1 = triangulos.length ? triangulos[0].getAncho() : rand(40, 80, d);
    const k     = rand(2, 5, d);
    const base2 = base1 * k;
    return new ProblemaMatematico(4, `📐 Semejanza de Triángulos`,
        `Dos triángulos semejantes. Base₁ = <strong>${base1} cm</strong>, k = <strong>${k}</strong>.<br>¿Cuánto mide Base₂?`,
        `Base₂ = Base₁ × k`,
        imgF('formulas_proporciones_semejanza.svg'), base2, 'Semejanza');
}
function escala_arq({cuadrados, rectangulos}, d){
    const escala = rand(10, 60, d) * 5;
    const med    = cuadrados.length ? cuadrados[0].getAncho() : rectangulos.length ? rectangulos[0].getAncho() : rand(30, 70, d);
    const real   = med * escala;
    return new ProblemaMatematico(4, `🗺️ Escala Arquitectónica 1:${escala}`,
        `En el plano (1:${escala}): <strong>${med} cm</strong>.<br>¿Medida real?`,
        `Medida real = medida plano × escala`,
        imgF('formulas_transformaciones_escalas.svg'), real, 'Escala');
}
function pitagoras({rectangulos, cuadrados}, d){
    const a = cuadrados.length   ? cuadrados[0].getAncho()  : rand(30, 80, d);
    const b = rectangulos.length ? rectangulos[0].getAlto() : rand(30, 80, d);
    const c = r1(Math.sqrt(a*a + b*b));
    return new ProblemaMatematico(4, `📐 Pitágoras: Diagonal`,
        `Rectángulo <strong>${a}×${b} cm</strong>.<br>¿Cuánto mide la diagonal? (1 decimal)`,
        `c = √(a² + b²)`,
        imgF('formulas_proporciones_semejanza.svg'), c, 'Pitágoras');
}
function poligono_regular({pentagonos}, d){
    const n    = rand(5, 9, d);
    const lado = pentagonos.length ? pentagonos[0].getAncho() : rand(25, 60, d);
    const apot = r1(lado / (2*Math.tan(Math.PI/n)));
    const area = r1((n*lado*apot)/2);
    return new ProblemaMatematico(4, `🔷 Polígono Regular (${n} lados)`,
        `${n} lados de <strong>${lado} cm</strong>, apotema <strong>${apot} cm</strong>.<br>¿Área?`,
        `A = (n × lado × apotema) / 2`,
        imgP('pentagono'), area, 'Polígono');
}
// NIVEL 5
function area_compuesta({corazones, estrellas, pentagonos, cuadrados, triangulos}, d){
    let total=0, enunciado='';
    if (corazones.length && estrellas.length>=2){
        total=1200+1540*2;
        enunciado=`Corazón (1200 cm²) + 2 Estrellas (1540 cm² c/u).<br>¿Área total?`;
    } else if (pentagonos.length && estrellas.length){
        const l=pentagonos[0].getAncho(), ap=r1(l*0.688), aP=r1((5*l*ap)/2);
        total=r1(aP+1540);
        enunciado=`Pentágono (${aP} cm²) + Estrella (1540 cm²).<br>¿Área total?`;
    } else {
        const l=cuadrados.length?cuadrados[0].getAncho():rand(50,90,d);
        const b=triangulos.length?triangulos[0].getAncho():rand(60,100,d);
        const h=triangulos.length?triangulos[0].getAlto():rand(50,90,d);
        const aC=l*l, aT=r1((b*h)/2);
        total=r1(aC+aT);
        enunciado=`Cuadrado (${aC} cm²) + Triángulo (${aT} cm²).<br>¿Área total?`;
    }
    return new ProblemaMatematico(5, `🧡 Área de Figura Compuesta`, enunciado,
        `Área total = suma de las áreas de cada figura`,
        imgF('formulas_area_perimetro.svg'), total, 'Compuesta');
}
function traslacion(d){
    const x1=rand(30,150,d), y1=rand(30,150,d);
    const dx=rand(20,120,d), dy=rand(10,90,d);
    const eje = Math.random()<0.5 ? 'X' : 'Y';
    const resp = eje==='X' ? dx : dy;
    return new ProblemaMatematico(5, `↔️ Traslación`,
        `Figura en (${x1},${y1}) → (${x1+dx},${y1+dy}).<br>¿Desplazamiento en eje <strong>${eje}</strong>?`,
        `Desplazamiento = coordenada final − coordenada inicial`,
        imgF('formulas_transformaciones_escalas.svg'), resp, 'Traslación');
}
function rotacion(){
    const angs=[90,180,270], ang=angs[Math.floor(Math.random()*3)];
    const res={90:'diferente',180:'invertida',270:'diferente'};
    return new ProblemaMatematico(5, `🔄 Rotación ${ang}°`,
        `Rotas tu figura <strong>${ang}°</strong>.<br>¿Cómo queda la orientación? <em>(diferente / igual / invertida)</em>`,
        `Rotación: gira la figura sin cambiar forma ni tamaño`,
        imgF('formulas_transformaciones_escalas.svg'), res[ang], 'Rotación');
}
function reflexion(){
    const ejes=['eje X','eje Y','eje diagonal'];
    const eje=ejes[Math.floor(Math.random()*3)];
    return new ProblemaMatematico(5, `🪞 Reflexión`,
        `Reflejas tu figura sobre el <strong>${eje}</strong>.<br>¿Qué propiedad conserva la imagen? <em>(escribe: simétrica)</em>`,
        `Reflexión: crea imagen especular respecto a un eje`,
        imgF('formulas_transformaciones_escalas.svg'), 'simétrica', 'Reflexión');
}
function distancia_puntos(d){
    const x1=rand(0,80,d), y1=rand(0,80,d);
    const x2=rand(x1+30,x1+150,d), y2=rand(y1+20,y1+120,d);
    const dist=r1(Math.sqrt((x2-x1)**2+(y2-y1)**2));
    return new ProblemaMatematico(5, `📍 Distancia entre Puntos`,
        `De <strong>(${x1},${y1})</strong> a <strong>(${x2},${y2})</strong>.<br>¿Cuál es la distancia? (1 decimal)`,
        `d = √[(x₂−x₁)² + (y₂−y₁)²]`,
        imgF('formulas_coordenadas.svg'), dist, 'Distancia');
}
function punto_medio(d){
    const x1=rand(0,80,d), y1=rand(0,80,d);
    const x2=rand(x1+20,x1+100,d), y2=rand(y1+20,y1+100,d);
    const mx=r1((x1+x2)/2), my=r1((y1+y2)/2);
    const eje=Math.random()<0.5?'X':'Y';
    const resp=eje==='X'?mx:my;
    return new ProblemaMatematico(5, `🎯 Punto Medio`,
        `Segmento de <strong>(${x1},${y1})</strong> a <strong>(${x2},${y2})</strong>.<br>¿Coordenada <strong>${eje}</strong> del punto medio?`,
        `M = (coordenada₁ + coordenada₂) / 2`,
        imgF('formulas_coordenadas.svg'), resp, 'Punto Medio');
}
function escala_areas({cuadrados, rectangulos}, d){
    const k    = rand(2, 5, d);
    const lado = cuadrados.length ? cuadrados[0].getAncho() : rectangulos.length ? rectangulos[0].getAncho() : rand(40, 80, d);
    const aOrig = lado*lado, aNueva=aOrig*k*k;
    return new ProblemaMatematico(5, `🔍 Escala y Áreas`,
        `Área original <strong>${aOrig} cm²</strong>, factor k = <strong>${k}</strong>.<br>¿Área de la figura ampliada? (A' = k²×A)`,
        `A' = k² × área original`,
        imgF('formulas_proporciones_semejanza.svg'), aNueva, 'Escala Área');
}