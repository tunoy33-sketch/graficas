// El sol que explota — adaptado de Khan Academy a p5.js
// Original: var sunSize = 30; draw = function() { ... }

let tamanoSol = 30; // tamaño inicial del sol

function setup() {
  createCanvas(400, 400).parent('lienzo');
  noStroke();
}

function draw() {
  // Cielo azul
  background(82, 222, 240);

  // Sol
  fill(255, 204, 0);
  ellipse(200, 298, tamanoSol, tamanoSol);

  // Tierra
  fill(76, 168, 67);
  rect(0, 300, 400, 100);

  // Aumentar el tamaño del sol
  tamanoSol = tamanoSol + 1;

  // "Explosión": cuando el sol ya cubrió todo el lienzo, vuelve a empezar
  if (tamanoSol > 900) {
    tamanoSol = 30;
  }
}
