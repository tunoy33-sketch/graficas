// Estrella fugaz — adaptado de Khan Academy a p5.js

let xPos = 0;
let yPos = 0;

function setup() {
  createCanvas(400, 400).parent('lienzo');
}

function draw() {
  background(29, 40, 115);

  // Estrella fugaz
  noStroke();
  fill(255, 242, 0);
  ellipse(xPos, yPos, 10, 10);

  // Cola de la estrella
  stroke(255, 255, 255);
  line(xPos - 20, yPos - 20, xPos, yPos);
  noStroke();

  // Movimiento
  xPos += 3;
  yPos += 2;

  // Reiniciar cuando salga de la pantalla
  if (xPos > 400 || yPos > 400) {
    xPos = 0;
    yPos = 0;
  }
}
