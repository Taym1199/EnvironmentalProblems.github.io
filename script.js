// script.js

function showAlert(topic) {
    alert("Welcome to the " + topic + " section!");
}
function showFact() {
  const facts = [
    "Over 8 million tons of plastic enter the oceans every year.",
    "Deforestation destroys around 10 million hectares of forest annually.",
    "Climate change is increasing global temperatures faster than ever before.",
    "Air pollution causes more deaths than smoking worldwide."
  ];

  const random = Math.floor(Math.random() * facts.length);
  document.getElementById("factText").textContent = facts[random];
}
// Accordion interaction
const accordions = document.querySelectorAll(".accordion");

accordions.forEach(btn => {
  btn.addEventListener("click", function () {
    this.classList.toggle("active");
    const panel = this.nextElementSibling;

    if (panel.style.maxHeight) {
      panel.style.maxHeight = null;
    } else {
      panel.style.maxHeight = panel.scrollHeight + "px";
    }
  });
});

// Interactive fact (from index)
function showFact() {
  const facts = [
    "Air pollution kills around 7 million people every year worldwide.",
    "More than 8 million tons of plastic enter oceans every year.",
    "Over 1 billion people lack access to clean drinking water.",
    "Noise pollution can permanently damage your hearing.",
    "Plastic can take more than 400 years to decompose."
  ];

  const random = Math.floor(Math.random() * facts.length);
  document.getElementById("factText").textContent = facts[random];
}

// ===== GLOBAL WARMING SIMULATOR =====
let temperature = 0;

function updateClimate() {
  document.getElementById("tempValue").textContent = "+" + temperature.toFixed(1) + " °C";
  document.getElementById("progressBar").style.width = (temperature / 5) * 100 + "%";

  const effect = document.getElementById("climateEffect");

  if (temperature === 0) {
    effect.textContent = "Stable climate.";
  } 
  else if (temperature < 1.5) {
    effect.textContent = "Safe zone, but action is still needed.";
  } 
  else if (temperature < 3) {
    effect.textContent = "Danger zone: extreme weather increases.";
  } 
  else {
    effect.textContent = "Critical level: ecosystems collapsing.";
  }
}

function increaseTemp() {
  if (temperature < 5) {
    temperature += 0.5;
    updateClimate();
  }
}

function decreaseTemp() {
  if (temperature > 0) {
    temperature -= 0.5;
    updateClimate();
  }
}

// ===== MINI GAME =====
let score = 0;

function goodAction() {
  score++;
  document.getElementById("score").textContent = score;
  document.getElementById("gameMessage").textContent = "Good choice! You helped the planet 🌍";
}

function badAction() {
  score--;
  document.getElementById("score").textContent = score;
  document.getElementById("gameMessage").textContent = "Bad choice. Pollution increased ⚠️";
}

// ===== QUIZ =====
function quizAnswer(correct) {
  const result = document.getElementById("quizResult");

  if (correct) {
    result.textContent = "Correct! CO₂ is the main greenhouse gas.";
  } else {
    result.textContent = "Wrong answer. Try again.";
  }
}



// ===== OZONE LAYER IMMERSIVE SIMULATION =====
const canvas = document.getElementById("ozoneCanvas");
const ctx = canvas.getContext("2d");
const slider = document.getElementById("pollutionSlider");
const ozoneText = document.getElementById("ozoneText");

let pollution = 0;

// PARTICLES (CFC)
const particles = [];
const numParticles = 50;

// Initialize particles
for (let i = 0; i < numParticles; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: canvas.height + Math.random() * 400,
    speed: 1 + Math.random() * 2,
    radius: 3 + Math.random() * 3
  });
}

function drawSimulation() {
  ctx.clearRect(0,0,canvas.width,canvas.height);

  // Draw Earth
  ctx.beginPath();
  ctx.arc(canvas.width/2, canvas.height*0.75, 60, 0, Math.PI*2);
  ctx.fillStyle = '#2ecc71';
  ctx.fill();

  // Draw Ozone Layer
  let ozoneOpacity = Math.max(0, 1 - pollution/100);
  ctx.beginPath();
  ctx.arc(canvas.width/2, canvas.height*0.75, 100, 0, Math.PI*2);
  ctx.strokeStyle = `rgba(0,204,255,${ozoneOpacity})`;
  ctx.lineWidth = 25;
  ctx.stroke();

  // Draw UV Rays
  for (let i = 0; i < 20; i++) {
    let angle = Math.PI/4 + (i*0.1);
    ctx.beginPath();
    ctx.moveTo(canvas.width/2, canvas.height*0.75 - 100);
    ctx.lineTo(canvas.width/2 + Math.cos(angle)*300, canvas.height*0.75 - Math.sin(angle)*300);
    ctx.strokeStyle = `rgba(255,255,0,${0.2 + 0.8*pollution/100})`;
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  // Draw CFC particles
  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI*2);
    ctx.fillStyle = 'rgba(255,0,255,0.6)';
    ctx.fill();
    p.y -= p.speed + pollution*0.05;
    if (p.y < 0) {
      p.y = canvas.height + Math.random() * 200;
      p.x = Math.random() * canvas.width;
    }
  });

  requestAnimationFrame(drawSimulation);
}

function updateOzone() {
  pollution = parseInt(slider.value);

  if (pollution < 20) ozoneText.textContent = "Ozone is healthy 🌍";
  else if (pollution < 50) ozoneText.textContent = "Warning: ozone thinning ⚠️";
  else if (pollution < 80) ozoneText.textContent = "Danger: ozone hole expanding 🚨";
  else ozoneText.textContent = "Critical: ecosystems at risk 🔴";
}

slider.addEventListener('input', updateOzone);

let animals = {
  tiger: {
    name: "Tiger",
    threat: "Main threat: Poaching and deforestation",
    population: 3900,
    decline: 96,
    survival: 4
  },
  polar: {
    name: "Polar Bear",
    threat: "Main threat: Melting ice caused by climate change",
    population: 26000,
    decline: 70,
    survival: 30
  },
  turtle: {
    name: "Sea Turtle",
    threat: "Main threat: Plastic pollution",
    population: 650000,
    decline: 50,
    survival: 50
  },
  rhino: {
    name: "Rhino",
    threat: "Main threat: Illegal hunting for horns",
    population: 27500,
    decline: 90,
    survival: 10
  }
};

let currentAnimal = null;

function showAnimal(type) {
  currentAnimal = animals[type];

  document.getElementById("animalName").innerText = currentAnimal.name;
  document.getElementById("animalThreat").innerText = currentAnimal.threat;
  document.getElementById("population").innerText = currentAnimal.population.toLocaleString() + " remaining";
  document.getElementById("decline").innerText = currentAnimal.decline + "% decline";
  document.getElementById("survivalBar").style.width = currentAnimal.survival + "%";
}

function protect() {
  if (!currentAnimal) return;

  if (currentAnimal.survival < 95) {
    currentAnimal.survival += 3;
    currentAnimal.population += Math.floor(currentAnimal.population * 0.01);
  }

  document.getElementById("population").innerText = currentAnimal.population.toLocaleString() + " remaining";
  document.getElementById("survivalBar").style.width = currentAnimal.survival + "%";
}

