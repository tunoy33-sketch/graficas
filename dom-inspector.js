// Inspector del DOM: dibuja en SVG el árbol de etiquetas de cada página del sitio.
// Cada nodo: { t: etiqueta, s: subtítulo (opcional), c: hijos }

const n = (t, s, c) => ({ t, s, c: c || [] });

// Partes comunes a todas las páginas
const cabeceraHead = () => n('<head>', '', [
  n('<meta>', '×2 (charset, viewport)'),
  n('<title>'),
  n('<link>', 'style.css')
]);

const header = () => n('<header>', '.sitio', [
  n('<h1>'),
  n('<nav>', '', [
    n('<ul>', '', [
      n('<li>', '×6', [n('<a>')])
    ])
  ])
]);

const footer = () => n('<footer>', '.sitio', [n('<p>')]);

const pagina = (main, scripts) => n('<html>', 'lang="es"', [
  cabeceraHead(),
  n('<body>', '', [header(), main, footer()].concat(scripts ? [scripts] : []))
]);

// Página de dibujo (sol, nubes, estrella)
const paginaDibujo = (js) => pagina(
  n('<main id="contenido">', '', [
    n('<h2>'),
    n('<p>'),
    n('<div id="lienzo">', 'p5.js lo inserta', [n('<canvas>', 'creado por createCanvas')]),
    n('<p>', '.pie-lienzo'),
    n('<section>', '', [n('<h3>'), n('<pre>', '', [n('<code>')])])
  ]),
  n('<script>', '×2 (p5.min.js, ' + js + ')')
);

const PAGINAS = [
  {
    nombre: 'index.html',
    raiz: pagina(
      n('<main id="contenido">', '', [
        n('<h2>', '×2'),
        n('<p>'),
        n('<div>', '.tarjetas', [
          n('<a>', '.tarjeta ×5', [n('<h3>'), n('<p>')])
        ])
      ])
    )
  },
  { nombre: 'sol.html', raiz: paginaDibujo('sol.js') },
  { nombre: 'nubes.html', raiz: paginaDibujo('nubes.js') },
  { nombre: 'estrella.html', raiz: paginaDibujo('estrella.js') },
  {
    nombre: 'teoria.html',
    raiz: pagina(
      n('<main id="contenido">', '', [
        n('<h2>'),
        n('<p>'),
        n('<section>', '×4 (canvas, 2d, p5js, khan)', [
          n('<h3>'),
          n('<p>', '×3-4'),
          n('<pre>', 'en 3 de ellas', [n('<code>')])
        ])
      ])
    )
  },
  {
    nombre: 'dom-inspector.html',
    raiz: pagina(
      n('<main id="contenido">', '', [
        n('<h2>'),
        n('<p>', '×2'),
        n('<div id="pestanas">', '.pestanas', [n('<button>', '×6')]),
        n('<div id="visor-arbol">', '', [n('<svg>', 'generado por JS')])
      ]),
      n('<script>', 'dom-inspector.js')
    )
  }
];

// ---------- Dibujo del árbol ----------
const NS = 'http://www.w3.org/2000/svg';
const ALTO = 46;
const SEP_X = 18;
const SEP_Y = 44;
const MARGEN = 20;
const ANCHO_CAR = 8.6;

function crear(nombre, atributos, texto) {
  const el = document.createElementNS(NS, nombre);
  for (const k in atributos) el.setAttribute(k, atributos[k]);
  if (texto !== undefined) el.textContent = texto;
  return el;
}

function medir(nodo) {
  const car = Math.max(nodo.t.length, (nodo.s || '').length * 0.78);
  nodo.w = Math.max(90, car * ANCHO_CAR + 26);
  nodo.c.forEach(medir);
  const suma = nodo.c.reduce((a, h) => a + h.ancho, 0) + SEP_X * Math.max(0, nodo.c.length - 1);
  nodo.ancho = Math.max(nodo.w, suma);
  nodo.sumaHijos = suma;
}

function posicionar(nodo, izq, nivel) {
  nodo.x = izq + nodo.ancho / 2;
  nodo.y = MARGEN + nivel * (ALTO + SEP_Y);
  let cursor = izq + (nodo.ancho - nodo.sumaHijos) / 2;
  nodo.c.forEach(h => {
    posicionar(h, cursor, nivel + 1);
    cursor += h.ancho + SEP_X;
  });
}

function profundidad(nodo) {
  return 1 + Math.max(0, ...nodo.c.map(profundidad));
}

function dibujar(raiz) {
  medir(raiz);
  posicionar(raiz, MARGEN, 0);

  const ancho = raiz.ancho + MARGEN * 2;
  const alto = profundidad(raiz) * (ALTO + SEP_Y) + MARGEN;
  const svg = crear('svg', { width: ancho, height: alto, viewBox: `0 0 ${ancho} ${alto}`, role: 'img' });
  const lineas = crear('g', {});
  const cajas = crear('g', {});
  svg.appendChild(lineas);
  svg.appendChild(cajas);

  (function recorrer(nodo) {
    nodo.c.forEach(h => {
      const yPadre = nodo.y + ALTO;
      const yMedio = yPadre + SEP_Y / 2;
      lineas.appendChild(crear('path', {
        d: `M ${nodo.x} ${yPadre} V ${yMedio} H ${h.x} V ${h.y}`,
        fill: 'none', stroke: '#64748b', 'stroke-width': 2
      }));
      recorrer(h);
    });

    cajas.appendChild(crear('rect', {
      x: nodo.x - nodo.w / 2, y: nodo.y, width: nodo.w, height: ALTO, rx: 10,
      fill: '#1e2839', stroke: '#5bbcf5', 'stroke-width': 2.5
    }));
    const tieneSub = !!nodo.s;
    cajas.appendChild(crear('text', {
      x: nodo.x, y: nodo.y + (tieneSub ? 20 : 28), 'text-anchor': 'middle',
      fill: '#ffffff', 'font-family': 'Consolas, monospace', 'font-size': 14, 'font-weight': 700
    }, nodo.t));
    if (tieneSub) {
      cajas.appendChild(crear('text', {
        x: nodo.x, y: nodo.y + 36, 'text-anchor': 'middle',
        fill: '#9aa8bd', 'font-family': 'Consolas, monospace', 'font-size': 11
      }, nodo.s));
    }
  })(raiz);

  const visor = document.getElementById('visor-arbol');
  visor.innerHTML = '';
  visor.appendChild(svg);
}

// ---------- Pestañas ----------
const contenedor = document.getElementById('pestanas');
PAGINAS.forEach((p, i) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = p.nombre;
  b.addEventListener('click', () => {
    contenedor.querySelectorAll('button').forEach(x => x.classList.remove('activa'));
    b.classList.add('activa');
    dibujar(p.raiz);
  });
  contenedor.appendChild(b);
  if (i === 0) b.click();
});
