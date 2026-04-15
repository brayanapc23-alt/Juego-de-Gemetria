import { GeometricCostructor } from "./Ejecucion.js";
const SVG_PATH =  'assets/';

const SVG_MAP = {
    cuadrado: 'cuadrado.svg',
    rectangulo: 'rectangulo.svg',
    rombo: 'rombo.svg',
    triangulo: 'triangulo.svg',
    pentagono: 'pentagono.svg',
    corazon: 'corazon.svg',
    estrella: 'estrella.svg',
    circulo: 'circulo.svg',
};
const RAREZA_MAP = {
    PiezaBase:  { texto: '⚪ Comun', color: '#aaa'},
    PiezaDecorativa: {texto: '🟡 Raro', color: '#d8db34'},
    PiezaEstructural: {texto: '🟠 Epico', color: '#e67e22'},
    PiezaEspecical: {texto: '🟣 Legendario', color: '#9b59b6'},
};
function crearCardPieza(pieza, nivelActual){
    const card = document.createElement('div');
    const bloqueada = pieza.getNivelDesbloqueo() > nivelActual;
    card.className = 'piece-card' + (bloqueada ? ' locked' : '');

    if(bloqueada){
        const lock = document.createElement('div');
        lock.className = 'piece-lock-icon';
        lock.textContent = '🔒';
        card.appendChild(lock);
    }
    //Imagenes
    const img = document.createElement('img');
    img.src = SVG_PATH + (SVG_MAP[pieza.getForma()] || 'cuadrado.svg');
    img.className = 'piece-preview';
    img.alt = pieza.getNombre();
    if (bloqueada) img.style.opacity = '0.4';
    card.appendChild(img);
    const nombre = document.createElement('div'); //nombre
    nombre.className = 'piece-name';
    nombre.textContent = pieza.getNombre();
    card.appendChild(nombre); 
    const rareza = RAREZA_MAP[pieza.constructor.name] || { texto: '⚪ Comun', color: '#aaa'}; //rareza
    const rarezaDiv = document.createElement('div');
    rarezaDiv.className = 'piece-rarity';
    rarezaDiv.textContent = rareza.texto;
    rarezaDiv.style.color = rareza.color;
    card.appendChild(rarezaDiv);
    const nivelDiv = document.createElement('div'); //nivel
    nivelDiv.className = 'piece-level';
    nivelDiv.textContent = bloqueada
        ?`🔓 Nivel ${pieza.getNivelDesbloqueo()}`
        :`Disponible`;
    card.appendChild(nivelDiv);
    //Click
    if(!bloqueada){
        card.addEventListener('click', () =>{
            console.log('Clik en:', pieza.getNombre(), 'juego:', juego);
            if(juego){
                juego.agregarPiezaDesdeInventario(pieza);
            }
        });
    }else{
        card.title = `Se desbloquea en el nivel ${pieza.getNivelDesbloqueo()}`;
    }
    return card;
}
function actualizarPanel(piezas, nivelActual){
    const grid = document.getElementById('piecesGrid');
    grid.innerHTML = '';
    piezas.forEach(pieza => {
        grid.appendChild(crearCardPieza(pieza, nivelActual));
    });
}
var juego;
juego = new GeometricCostructor(
    'constructionCanvas',
    (nivelCompletado, puntuacion) => {
        console.log(`Nivel ${nivelCompletado} completado. Puntos: ${puntuacion}`);
    },
    (piezasDisponibles, nivelActual) => {
        setTimeout(() => {
            actualizarPanel(piezasDisponibles, nivelActual);
        }, 0);
    }
);

