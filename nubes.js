// Nubes que se separan — adaptado de Khan Academy a p5.js

let leftX = 150;
let rightX = 250;
let sunRadius = 100;

function setup() {
  createCanvas(400, 400).parent('lienzo');
  noStroke();
}

function draw() {
  background(184, 236, 255);

  // Sol
  fill(255, 170, 0);
  ellipse(200, 100, sunRadius, sunRadius);

  // Nubes
  fill(255, 255, 255);

  // Nube izquierda
  ellipse(leftX, 150, 126, 97);
  ellipse(leftX + 62, 150, 70, 60);
  ellipse(leftX - 62, 150, 70, 60);

  // Nube derecha
  ellipse(rightX, 100, 126, 97);
  ellipse(rightX + 62, 100, 70, 60);
  ellipse(rightX - 62, 100, 70, 60);

  // Las nubes se separan: una va hacia la izquierda y la otra hacia la derecha
  leftX -= 1;
  rightX += 1;

  // Cuando ambas salen del lienzo, se reinicia la animación
  if (leftX < -100) {
    leftX = 150;
    rightX = 250;
  }
}
