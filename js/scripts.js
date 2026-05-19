// P5.js
function setup() {
  let canvas = createCanvas(windowWidth, windowHeight);
  canvas.parent("bg");
  noStroke();
}

function draw() {
  // pale purple background
  background(232, 224, 250);

  // BIG CIRCLE 
  fill(170, 160, 240);
  ellipse(-200, height * 0.4, 900);

  // BIG SQUARE 
  fill(255, 190, 220);
  rect(width - 300, height - 250, 600, 600);

  // BIG TRIANGLE 
  fill(170, 210, 255);
  triangle(
    width * 0.6,
    -200,
    width + 300,
    height * 0.3,
    width * 0.8,
    height * 0.6
  );
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  redraw(); // redraw once after resize
}

// form submission
document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;


  document.getElementById("message").textContent =
    "Thank you, " + name + "! An email has been sent to " + email + ".";
});

