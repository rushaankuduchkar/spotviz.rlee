let songs = [
  {name:"Blinding Lights", artist:"The Weeknd", genre:"pop", dance:0.8, energy:0.9, valence:0.7, tempo:171, pop:95},
  {name:"Titanium", artist:"David Guetta", genre:"edm", dance:0.7, energy:0.95, valence:0.6, tempo:126, pop:90},
  {name:"Smells Like Teen Spirit", artist:"Nirvana", genre:"rock", dance:0.5, energy:0.85, valence:0.4, tempo:117, pop:88},
  {name:"HUMBLE.", artist:"Kendrick Lamar", genre:"hiphop", dance:0.9, energy:0.8, valence:0.5, tempo:150, pop:92},
  {name:"Holocene", artist:"Bon Iver", genre:"indie", dance:0.3, energy:0.4, valence:0.6, tempo:90, pop:70},
  {name:"Levitating", artist:"Dua Lipa", genre:"pop", dance:0.85, energy:0.8, valence:0.9, tempo:103, pop:93},
  {name:"Animals", artist:"Martin Garrix", genre:"edm", dance:0.6, energy:0.98, valence:0.5, tempo:128, pop:89},
  {name:"Bohemian Rhapsody", artist:"Queen", genre:"rock", dance:0.4, energy:0.7, valence:0.6, tempo:72, pop:94},
  {name:"SICKO MODE", artist:"Travis Scott", genre:"hiphop", dance:0.8, energy:0.9, valence:0.6, tempo:155, pop:91},
  {name:"Skinny Love", artist:"Bon Iver", genre:"indie", dance:0.2, energy:0.3, valence:0.4, tempo:76, pop:75}
];

let particles = [];
let activeGenre = "all";

function setup() {
  createCanvas(windowWidth, windowHeight);
  textFont("monospace");
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

function draw() {
  background(10, 10, 20, 25);

  translate(width / 2, height / 2);

  let t = frameCount * 0.003;

  let margin = min(width, height) * 0.1;
  let clusterRangeX = width * 0.35;
  let clusterRangeY = height * 0.35;

  //PARTICLES
  for (let p of particles) {
    fill(200, 200, 255, p.life);
    noStroke();
    ellipse(p.x, p.y, p.size);
    p.life -= 2;
  }
  particles = particles.filter(p => p.life > 0);

  for (let i = 0; i < songs.length; i++) {
    let s = songs[i];

    if (activeGenre !== "all" && s.genre !== activeGenre) continue;

    //COLOR
    let col = color(
      map(s.valence, 0, 1, 80, 255),
      map(s.valence, 0, 1, 60, 120),
      map(s.valence, 0, 1, 200, 255)
    );

    let size = map(s.energy, 0, 1, width * 0.01, width * 0.05);
    let glow = map(s.pop, 0, 100, 60, 180);

    //RESPONSIVE CLUSTERING
    let baseX = map(s.energy, 0, 1, -clusterRangeX, clusterRangeX);
    let baseY = map(s.valence, 0, 1, clusterRangeY, -clusterRangeY);

    let x, y;

    //GENRE BEHAVIOR
    if (s.genre === "pop") {
      x = baseX + cos(t + i) * width * 0.05;
      y = baseY + sin(t + i) * height * 0.05;
    }

    else if (s.genre === "edm") {
      let pulse = sin(t * 2 + i) * width * 0.03;
      x = baseX + cos(t * 1.5 + i) * (width * 0.08 + pulse);
      y = baseY + sin(t * 1.5 + i) * (width * 0.08 + pulse);
    }

    else if (s.genre === "rock") {
      x = baseX + sin(t * 0.5 + i) * width * 0.15;
      y = baseY + sin(t * 0.2 + i) * height * 0.03;
    }

    else if (s.genre === "hiphop") {
      x = baseX + sin(t * 0.6 + i) * width * 0.06;
      y = baseY + abs(sin(t * 2 + i)) * height * 0.2 - height * 0.1;
    }

    else if (s.genre === "indie") {
      x = baseX + sin(t * 0.2 + i) * width * 0.08 + cos(t * 0.1 + i) * width * 0.04;
      y = baseY + cos(t * 0.2 + i) * height * 0.08;
    }

    //PARTICLE TRAIL
    particles.push({
      x: x,
      y: y,
      life: 100,
      size: size * 0.2
    });

    //GLOW
    noStroke();
    for (let g = 2; g > 0; g--) {
      fill(red(col), green(col), blue(col), glow / (g * 2));
      ellipse(x, y, size * g);
    }

    //CORE
    fill(col);
    ellipse(x, y, size);

    //HOVER
    if (dist(mouseX - width/2, mouseY - height/2, x, y) < size) {
      fill(255);
      textSize(width * 0.012);
      text(s.name + " — " + s.artist, x + 10, y);
    }
  }

  //UI TEXT
  resetMatrix();
  fill(150);
  textSize(width * 0.012);
  text("1-5: filter genres | 0: all", width * 0.02, height - height * 0.03);
}

function keyPressed() {
  if (key === '1') activeGenre = "pop";
  if (key === '2') activeGenre = "edm";
  if (key === '3') activeGenre = "rock";
  if (key === '4') activeGenre = "hiphop";
  if (key === '5') activeGenre = "indie";
  if (key === '0') activeGenre = "all";
}