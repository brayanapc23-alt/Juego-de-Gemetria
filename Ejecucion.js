import {PiezaBase} from './PiezaBase.js';
import {PiezaDecorativa} from './PiezaDecorativa.js';
import {PiezaEstructural} from './PiezaEstructural.js';
import {PiezaEspecical} from './PiezaEspecial.js';
import {FiguraObjetivo} from './PiezasObjetivos.js';
import {generarProblemaDinamico} from './problema_matematico.js';

export class GeometricCostructor{
    #canvas;
    #ctx;
    #todasLasPiezas = [];
    #piezasDisponibles = [];
    #piezasConstruidas = [];
    #piezaArrastrada = null;
    #offsetX = 0;
    #offsetY = 0;
    #puntuacion = 0;
    #nivelActual = 1;
    #retos = {};
    #retoActual = null;
    #problemaActual = null;
    #mensajeTimeout = null;
    #onNivelCompetado = null;
    #onPiezasActualizadas = null;
    #esperandoProblema = false;
    //Sistema de vidas
    #vidasMaximas  = 5;
    #vidasActuales = 5;
    // Dificultad dinámica por puntuación
    // 1 = normal | 2 = difícil (≥300 pts) | 3 = experto (≥600 pts)
    #getDificultad(){
        if (this.#puntuacion >= 600) return 3;
        if (this.#puntuacion >= 300) return 2;
        return 1;
    }
    constructor(canvasId, onNivelCompleto, onPiezasActualizadas){
        this.#canvas = document.getElementById(canvasId);
        this.#ctx    = this.#canvas.getContext('2d');
        this.#onNivelCompetado     = onNivelCompleto;
        this.#onPiezasActualizadas = onPiezasActualizadas;
        this.#inicializarCatalogoPiezas();
        this.#inicializarNiveles();
        this.#configurarEventos();
        this.#ConfigurarModal();
        this.#CargarNivel(this.#nivelActual);
        this.#dibujar();
    }
    //Catálogo de piezas 
    #inicializarCatalogoPiezas(){
        this.#todasLasPiezas.push(new PiezaBase('base_cuad',  'Base Cuadrada',     'cuadrado',   '#8B4513', 55, 55, 1));
        this.#todasLasPiezas.push(new PiezaBase('base_rect',  'Base Rectangular',  'rectangulo', '#8a360f', 75, 45, 1));
        this.#todasLasPiezas.push(new PiezaBase('techo_tri',  'Techo Triangular',  'triangulo',  '#C0392B', 65, 55, true, 1));
        this.#todasLasPiezas.push(new PiezaDecorativa('ventana_cuad', 'Ventana',           'cuadrado', '#F4D03F', 28, 28, 'ventana', 2));
        this.#todasLasPiezas.push(new PiezaDecorativa('ventana_circ', 'Ventana Circular',  'circulo',  '#F4D03F', 25, 25, 'ventana', 2));
        this.#todasLasPiezas.push(new PiezaBase('base_circ',  'Base Circular',     'circulo',    '#CD853F', 50, 50, 2));
        this.#todasLasPiezas.push(new PiezaEstructural('columna',     'Columna',           'rectangulo','#BDC3C7', 30, 80, false, 3));
        this.#todasLasPiezas.push(new PiezaDecorativa('adorno_tri',   'Adorno Triangular', 'triangulo', '#E67E22', 22, 22, 'adorno', 3));
        this.#todasLasPiezas.push(new PiezaBase('base_grande', 'Base Grande',       'cuadrado',   '#8B6914', 70, 70, 3));
        this.#todasLasPiezas.push(new PiezaEspecical('pentagono',      'Pentágono Mágico',  'pentagono', '#9B59B6', 50, 50, 'volador', 4));
        this.#todasLasPiezas.push(new PiezaEspecical('estrella',       'Estrella Brillante','estrella',  '#F1C40F', 45, 45, 'anclaje', 4));
        this.#todasLasPiezas.push(new PiezaDecorativa('torre',         'Torre',             'rectangulo','#95A5A6', 40, 90, false, 4));
        this.#todasLasPiezas.push(new PiezaEspecical('corazon',        'Coraje Legendario', 'corazon',   '#E74C3C', 45, 45, 'volador', 5));
        this.#todasLasPiezas.push(new PiezaEspecical('estrella_dorada','Estrella Dorada',   'estrella',  '#FFD700', 50, 50, 'anclaje', 5));
        this.#todasLasPiezas.push(new PiezaDecorativa('ojo_magico',    'Ojo Mágico',        'circulo',   '#2ECC71', 25, 25, 'ojo', 5));
    }
    #inicializarNiveles(){
        this.#retos = {
            1: new FiguraObjetivo('🏠 Casa Simple', [
                {forma: 'cuadrado',  cantidad: 1, tipo: 'PiezaBase'},
                {forma: 'triangulo', cantidad: 1, tipo: 'PiezaEstructural'}
            ], 'Construye una casa con base cuadrada y techo triangular'),

            2: new FiguraObjetivo('🏢 Casa con Ventanas', [
                {forma: 'rectangulo', cantidad: 1, tipo: 'PiezaBase'},
                {forma: 'triangulo',  cantidad: 1, tipo: 'PiezaEstructural'},
                {forma: 'cuadrado',   cantidad: 2, tipo: 'PiezaDecorativa'},
            ], 'Construye 2 ventanas a tu construcción'),

            3: new FiguraObjetivo('🏛️ Templo de Columnas', [
                {forma: 'cuadrado',   cantidad: 1, tipo: 'PiezaBase'},
                {forma: 'rectangulo', cantidad: 2, tipo: 'PiezaBase'},
                {forma: 'triangulo',  cantidad: 1, tipo: 'PiezaEstructural'},
                {forma: 'rectangulo', cantidad: 2, tipo: 'PiezaEstructural'}
            ], 'Construye un templo de 3 columnas'),

            4: new FiguraObjetivo('⭐ Constelación Estrella', [
                {forma: 'pentagono', cantidad: 1, tipo: 'PiezaEspecial'},
                {forma: 'estrella',  cantidad: 1, tipo: 'PiezaEspecial'},
                {forma: 'circulo',   cantidad: 3, tipo: 'PiezaDecorativa'},
                {forma: 'cuadrado',  cantidad: 1, tipo: 'PiezaBase'}
            ], 'Crea una figura celestial con pentágono y estrella'),

            5: new FiguraObjetivo('🧡 Corazón Legendario', [
                {forma: 'corazon',   cantidad: 1, tipo: 'PiezaEspecial'},
                {forma: 'estrella',  cantidad: 2, tipo: 'PiezaEspecial'},
                {forma: 'triangulo', cantidad: 3, tipo: 'PiezaEstructural'},
                {forma: 'circulo',   cantidad: 3, tipo: 'PiezaDecorativa'}
            ], 'Construye la figura legendaria del Coraje')
        };
    }
    //Sistema de vidas
    #renderizarVidas(){
        const contenedor = document.getElementById('vidasContainer');
        if (!contenedor) return;
        contenedor.innerHTML = '';
        for (let i = 0; i < this.#vidasMaximas; i++){
            const span = document.createElement('span');
            span.className   = 'vida-corazon';
            span.textContent = i < this.#vidasActuales ? '❤️' : '🖤';
            contenedor.appendChild(span);
        }
    }
    #perderVida(){
        this.#vidasActuales--;
        this.#renderizarVidas();
        if (this.#vidasActuales <= 0){
            this.#mostrarMensaje('💀 ¡Sin vidas! Reiniciando nivel...', '#ff3c00');
            setTimeout(() => {
                this.#vidasActuales = this.#vidasMaximas;
                this.#reiniciarNivel();
            }, 1800);
        } else {
            this.#mostrarMensaje(
                `💔 Incorrecto — ${this.#vidasActuales} vida${this.#vidasActuales === 1 ? '' : 's'} restante${this.#vidasActuales === 1 ? '' : 's'}`,
                '#ff6b6b'
            );
        }
    }

    //Eventos canvas 
    #configurarEventos(){
        this.#canvas.addEventListener('mousedown', (e) => {
            if (this.#esperandoProblema) return;
            const rect   = this.#canvas.getBoundingClientRect();
            const scaleX = this.#canvas.width  / rect.width;
            const scaleY = this.#canvas.height / rect.height;
            const mouseX = (e.clientX - rect.left) * scaleX;
            const mouseY = (e.clientY - rect.top)  * scaleY;
            for (let i = this.#piezasConstruidas.length - 1; i >= 0; i--){
                const pieza = this.#piezasConstruidas[i];
                if (pieza.contienePunto(mouseX, mouseY, 1)){
                    this.#piezaArrastrada = pieza;
                    this.#offsetX = mouseX - pieza.getPosX();
                    this.#offsetY = mouseY - pieza.getPosY();
                    this.#piezasConstruidas.splice(i, 1);
                    this.#piezasConstruidas.push(pieza);
                    break;
                }
            }
        });
        window.addEventListener('mousemove', (e) => {
            if (this.#piezaArrastrada && !this.#esperandoProblema){
                const rect   = this.#canvas.getBoundingClientRect();
                const scaleX = this.#canvas.width  / rect.width;
                const scaleY = this.#canvas.height / rect.height;
                const mouseX = (e.clientX - rect.left) * scaleX;
                const mouseY = (e.clientY - rect.top)  * scaleY;
                this.#piezaArrastrada.setPosicion(mouseX - this.#offsetX, mouseY - this.#offsetY);
                this.#dibujar();
            }
        });

        window.addEventListener('mouseup', () => {
            if (this.#piezaArrastrada && !this.#esperandoProblema){
                const esValida = this.#validarPosicion(this.#piezaArrastrada);
                if (esValida){
                    if (!this.#piezasConstruidas.includes(this.#piezaArrastrada)){
                        this.#piezasConstruidas.push(this.#piezaArrastrada);
                        this.#verificarCompletado();
                    }
                } else {
                    this.#mostrarMensaje('🎫 Posición Inválida', '#ff6b6b');
                }
                this.#piezaArrastrada = null;
                this.#dibujar();
            }
        });

        document.getElementById('resetBtn').addEventListener('click', () => {
            if (!this.#esperandoProblema) this.#reiniciarNivel();
        });
    }
    // Modal matemático
    #ConfigurarModal(){
        const modal       = document.getElementById('mathModal');
        const closeBtn    = document.getElementById('closeModal');
        const submitBtn   = document.getElementById('submitAnswer');
        const answerInput = document.getElementById('answerInput');
        const feedbackDiv = document.getElementById('feedback');

        closeBtn.addEventListener('click', () => { modal.style.display = 'none'; });
        window.addEventListener('click',  (e) => { if (e.target === modal) modal.style.display = 'none'; });

        submitBtn.addEventListener('click', () => {
            const respuesta = answerInput.value.trim();
            if (!respuesta){
                feedbackDiv.innerHTML = '❌ Ingresa una respuesta';
                feedbackDiv.className = 'feedback incorrect';
                return;
            }

            if (this.#problemaActual.verificarRespuesta(respuesta)){
                //CORRECTO 
                const dif    = this.#getDificultad();
                const puntos = 50 * this.#nivelActual * dif;
                this.#puntuacion += puntos;
                document.getElementById('scoreValue').innerText = this.#puntuacion;
                // Recuperar 1 vida al acertar
                if (this.#vidasActuales < this.#vidasMaximas){
                    this.#vidasActuales = Math.min(this.#vidasMaximas, this.#vidasActuales + 1);
                    this.#renderizarVidas();
                }
                feedbackDiv.innerHTML = `✅ ¡Correcto! +${puntos} pts${dif > 1 ? ` (×${dif} dificultad)` : ''}`;
                feedbackDiv.className = 'feedback correct';
                setTimeout(() => {
                    modal.style.display   = 'none';
                    answerInput.value     = '';
                    feedbackDiv.innerHTML = '';
                    feedbackDiv.className = 'feedback';
                    this.#esperandoProblema = false;

                    const nextBtn = document.getElementById('nextLevelBtn');
                    const textoBtn = {
                        1: '🏢 Ir a Casa con Ventanas',
                        2: '🏛️ Ir al Templo de Columnas',
                        3: '⭐ Ir a Constelación Estelar',
                        4: '🧡 Ir al Corazón Legendario',
                        5: '🏆 ¡Juego Completado!'
                    };
                    const mensajeExito = {
                        1: '🎉 ¡Casa construida! Avanza al nivel 2',
                        2: '🎉 ¡Ventanas puestas! El templo te espera',
                        3: '🎉 ¡Templo erigido! Las estrellas brillan',
                        4: '🎉 ¡Constelación trazada! El corazón aguarda',
                        5: '🏆 ¡LEYENDA COMPLETADA! ¡Eres el maestro!'
                    };
                    if (this.#nivelActual < 5){
                        nextBtn.innerHTML = textoBtn[this.#nivelActual];
                        nextBtn.disabled  = false;
                        nextBtn.classList.remove('hidden');
                        this.#mostrarMensaje(mensajeExito[this.#nivelActual], '#4caf50');
                        if (this.#onNivelCompetado)
                            this.#onNivelCompetado(this.#nivelActual, this.#puntuacion);
                    } else {
                        nextBtn.innerHTML = textoBtn[5];
                        nextBtn.disabled  = true;
                        nextBtn.classList.remove('hidden');
                        this.#mostrarMensaje(mensajeExito[5], '#ffd700');
                    }
                    nextBtn.onclick = () => {
                        if (this.#nivelActual < 5){
                            const sig = this.#nivelActual + 1;
                            const bienvenida = {
                                2: '🏢 Nivel 2: ¡Agrega ventanas!',
                                3: '🏛️ Nivel 3: ¡Erige el Templo!',
                                4: '⭐ Nivel 4: ¡Traza la Constelación!',
                                5: '🧡 Nivel 5: ¡El Corazón Legendario!'
                            };
                            this.#vidasActuales = this.#vidasMaximas; // restaurar al subir nivel
                            this.#CargarNivel(sig);
                            this.#mostrarMensaje(bienvenida[sig], '#ffd966');
                        }
                    };

                }, 1500);

            } else {
                //INCORRECTO 
                feedbackDiv.innerHTML = `❌ Incorrecto. Era: <strong>${this.#problemaActual.getRespuestaCorrecta()}</strong>`;
                feedbackDiv.className = 'feedback incorrect';
                this.#perderVida();
                if (this.#vidasActuales > 0){
                    // Quedan vidas → nuevo problema diferente tras 2 s
                    setTimeout(() => {
                        feedbackDiv.innerHTML = '';
                        feedbackDiv.className = 'feedback';
                        answerInput.value     = '';
                        this.#mostrarProblema();   // genera problema distinto
                    }, 2000);
                } else {
                    // Sin vidas → cerrar modal (reinicio ya lo hace #perderVida)
                    setTimeout(() => {
                        modal.style.display   = 'none';
                        answerInput.value     = '';
                        feedbackDiv.innerHTML = '';
                        feedbackDiv.className = 'feedback';
                    }, 1800);
                }
            }
        });
    }
    // Mostrar problema
    #mostrarProblema(){
        const modal = document.getElementById('mathModal');
        // Generar problema con dificultad dinámica
        this.#problemaActual = generarProblemaDinamico(
            this.#piezasConstruidas,
            this.#nivelActual,
            this.#getDificultad()          // ← pasa el multiplicador
        );
        document.getElementById('modalTitle').innerHTML     = `📐 ${this.#problemaActual.getTema()}`;
        document.getElementById('formulaDisplay').innerHTML = this.#problemaActual.getFormula();
        document.getElementById('problemText').innerHTML    = this.#problemaActual.getEnunciado();

        // Badge de dificultad en el modal (elemento opcional)
        const difEl = document.getElementById('modalDificultad');
        if (difEl){
            const difTextos = {1: '🟢 Normal', 2: '🟡 Difícil', 3: '🔴 Experto'};
            difEl.innerHTML = difTextos[this.#getDificultad()];
        }
        // Fórmula SVG
        const formulaSVGContent = this.#problemaActual.getFormulaSVG();
        const verBtn            = document.getElementById('verFormulaBtn');
        const formulaModal      = document.getElementById('formulaModal');
        const formulaModalImg   = document.getElementById('formulaModalImg');

        const srcMatch = formulaSVGContent.match(/src=["']([^"']+)["']/);
        if (srcMatch && srcMatch[1]){
            formulaModalImg.src            = srcMatch[1];
            formulaModalImg.style.width    = '100%';
            formulaModalImg.style.cursor   = 'zoom-in';
            formulaModalImg.dataset.zoomed = 'false';
            verBtn.style.display           = 'block';
        } else {
            verBtn.style.display = 'none';
        }

        const cerrarFormulaModal = () => {
            formulaModal.style.display     = 'none';
            document.body.style.overflow   = '';
            formulaModalImg.style.width    = '100%';
            formulaModalImg.style.cursor   = 'zoom-in';
            formulaModalImg.dataset.zoomed = 'false';
        };

        verBtn.onclick = () => {
            formulaModal.style.display   = 'block';
            document.body.style.overflow = 'hidden';
        };
        document.getElementById('closeFormulaModal').onclick = cerrarFormulaModal;
        formulaModal.onclick = (e) => { if (e.target === formulaModal) cerrarFormulaModal(); };
        formulaModalImg.onclick = (e) => {
            e.stopPropagation();
            const zoomed = formulaModalImg.dataset.zoomed === 'true';
            formulaModalImg.style.width    = zoomed ? '100%'    : '200%';
            formulaModalImg.style.cursor   = zoomed ? 'zoom-in' : 'zoom-out';
            formulaModalImg.dataset.zoomed = zoomed ? 'false'   : 'true';
        };

        modal.style.display                           = 'block';
        document.getElementById('answerInput').value  = '';
        document.getElementById('feedback').innerHTML = '';
        document.getElementById('feedback').className = 'feedback';
    }
    // Validación y progreso 
    #validarPosicion(pieza){
        for (let otra of this.#piezasConstruidas){
            if (otra === pieza) continue;
            if (pieza.colisionaCon(otra, 1)) return false;
        }
        const x = pieza.getPosX(), y = pieza.getPosY();
        const w = pieza.getAncho(), h = pieza.getAlto();
        if (x < 0 || y < 0 || x + w > this.#canvas.width || y + h > this.#canvas.height)
            return false;
        return pieza.validarEncaje(this.#retoActual, this.#piezasConstruidas);
    }
    #verificarCompletado(){
        if (this.#retoActual.verificarCompletado(this.#piezasConstruidas)){
            this.#esperandoProblema = true;
            this.#mostrarProblema();
        } else {
            this.#actualizarProgreso();
        }
    }
    #actualizarProgreso(){
        const progreso = this.#retoActual.getProgreso(this.#piezasConstruidas);
        document.getElementById('progressBar').style.width = `${progreso}%`;
    }
    // Cargar nivel 
    #CargarNivel(nivel){
        this.#nivelActual       = nivel;
        this.#retoActual        = this.#retos[nivel];
        this.#piezasConstruidas = [];
        this.#esperandoProblema = false;

        const nextBtn = document.getElementById('nextLevelBtn');
        nextBtn.classList.add('hidden');
        nextBtn.disabled  = false;
        nextBtn.innerHTML = '➡️ Siguiente Nivel';

        this.#renderizarVidas();
        this.#actualizarProgreso();
        this.#actualizarPiezasDisponibles();

        document.getElementById('levelNumber').innerText   = nivel;
        document.getElementById('challengeName').innerHTML = this.#retoActual.getNombre();

        const difficultyMap = {
            1: {Text: '🟢 FÁCIL',      color: '#4caf50', bg: '#4caf5033'},
            2: {Text: '🟡 INTERMEDIO', color: '#F3EF21', bg: '#AFA84C33'},
            3: {Text: '🟠 AVANZADO',   color: '#ff9800', bg: '#ff980033'},
            4: {Text: '🔴 EXPERTO',    color: '#f44336', bg: '#f4433633'},
            5: {Text: '🟣 LEGENDARIO', color: '#9c27b0', bg: '#9c27b033'}
        };
        const diff    = difficultyMap[nivel];
        const diffTag = document.getElementById('difficultyTag');
        diffTag.innerHTML        = diff.Text;
        diffTag.style.background = diff.bg;
        diffTag.style.color      = diff.color;

        this.#mostrarMensaje(`Nivel ${nivel}: ${this.#retoActual.getDescripcion()}`, '#ffd966');
        this.#dibujar();
    }

    cargarNivel(nivel){ this.#CargarNivel(nivel); }

    #reiniciarNivel(){
        this.#piezasConstruidas = [];
        this.#esperandoProblema = false;
        this.#vidasActuales     = this.#vidasMaximas;
        this.#actualizarProgreso();
        this.#renderizarVidas();

        const nextBtn = document.getElementById('nextLevelBtn');
        nextBtn.classList.add('hidden');
        nextBtn.disabled  = false;
        nextBtn.innerHTML = '➡️ Siguiente Nivel';

        this.#mostrarMensaje('🔄 Nivel reiniciado — vidas restauradas', '#ff9800');
        this.#dibujar();
    }

    #actualizarPiezasDisponibles(){
        this.#piezasDisponibles = this.#todasLasPiezas.filter(
            p => p.getNivelDesbloqueo() <= this.#nivelActual
        );
        if (this.#onPiezasActualizadas)
            this.#onPiezasActualizadas(this.#piezasDisponibles, this.#nivelActual);
    }

    #mostrarMensaje(text, color){
        const msgDiv = document.getElementById('message');
        msgDiv.innerHTML   = text;
        msgDiv.style.color = color;
        if (this.#mensajeTimeout) clearTimeout(this.#mensajeTimeout);
        this.#mensajeTimeout = setTimeout(() => {
            msgDiv.innerHTML   = '✨ Arrastra piezas al área de construcción ✨';
            msgDiv.style.color = '#ffcc80';
        }, 2500);
    }

    // Dibujo
    #dibujar(){
        this.#ctx.clearRect(0, 0, this.#canvas.width, this.#canvas.height);

        this.#ctx.strokeStyle = '#ffd96633';
        this.#ctx.lineWidth   = 1;
        for (let i = 0; i < this.#canvas.width; i += 40){
            this.#ctx.beginPath(); this.#ctx.moveTo(i, 0); this.#ctx.lineTo(i, this.#canvas.height); this.#ctx.stroke();
            this.#ctx.beginPath(); this.#ctx.moveTo(0, i); this.#ctx.lineTo(this.#canvas.width, i);  this.#ctx.stroke();
        }

        for (const pieza of this.#piezasConstruidas)
            pieza.dibujar(this.#ctx, pieza.getPosX(), pieza.getPosY(), 1);

        if (this.#piezaArrastrada && !this.#esperandoProblema){
            this.#ctx.globalAlpha = 0.7;
            this.#piezaArrastrada.dibujar(this.#ctx, this.#piezaArrastrada.getPosX(), this.#piezaArrastrada.getPosY(), 1);
            this.#ctx.globalAlpha = 1;
        }

        if (this.#retoActual && !this.#esperandoProblema){
            this.#ctx.font       = "12px 'Segoe UI'";
            this.#ctx.fillStyle  = '#ffd966';
            this.#ctx.shadowBlur = 0;
            const reqs = this.#retoActual.getPiezasRequeridas()
                .filter(r => r.cantidad !== undefined)
                .map(r => `${r.cantidad} ${r.forma}`)
                .join(', ');
            this.#ctx.fillText(`📑 Requiere: ${reqs}`, 10, 25);
        }
    }
    // Inventario
    agregarPiezaDesdeInventario(piezaOriginal){
        if (this.#esperandoProblema){
            this.#mostrarMensaje('💢 Completa el problema matemático primero', '#ff3c00');
            return;
        }
        const clon   = this.#clonarPieza(piezaOriginal);
        let colocada = false;

        for (let i = 0; i < 20; i++){
            const x = 10 + Math.random() * (this.#canvas.width  - clon.getAncho() - 20);
            const y = 10 + Math.random() * (this.#canvas.height - clon.getAlto()  - 20);
            clon.setPosicion(x, y);
            if (this.#validarPosicion(clon)){
                this.#piezasConstruidas.push(clon);
                this.#verificarCompletado();
                this.#dibujar();
                this.#mostrarMensaje(`➕ ${clon.getNombre()} agregada`, '#4caf50');
                colocada = true;
                break;
            }
        }
        if (!colocada)
            this.#mostrarMensaje(`❌ No hay espacio para ${clon.getNombre()}`, '#ff6b6b');
    }
    #clonarPieza(original){
        const s = '_' + Date.now() + '_' + Math.floor(Math.random() * 1000);
        if (original.constructor.name === 'PiezaBase')
            return new PiezaBase(original.getId()+s, original.getNombre(), original.getForma(), original.getColor(), original.getAncho(), original.getAlto(), original.getNivelDesbloqueo());
        if (original.constructor.name === 'PiezaEstructural')
            return new PiezaEstructural(original.getId()+s, original.getNombre(), original.getForma(), original.getColor(), original.getAncho(), original.getAlto(), original.getRequiereSoporte?.() || false, original.getNivelDesbloqueo());
        if (original.constructor.name === 'PiezaEspecial')
            return new PiezaEspecical(original.getId()+s, original.getNombre(), original.getForma(), original.getColor(), original.getAncho(), original.getAlto(), original.getEfectoEspecial?.() || 'normal', original.getNivelDesbloqueo());
        return new PiezaDecorativa(original.getId()+s, original.getNombre(), original.getForma(), original.getColor(), original.getAncho(), original.getAlto(), original.getTipoDecorativo?.() || 'deco', original.getNivelDesbloqueo());
    }

    getPuntuacion()      { return this.#puntuacion; }
    getNivelActual()     { return this.#nivelActual; }
    getPiezaDisponible() { return this.#piezasDisponibles; }
}