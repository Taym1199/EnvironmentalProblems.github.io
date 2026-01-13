// ===== OZONE LAYER SIMULATION v2 =====
const canvas2 = document.getElementById("ozoneCanvas2");
const ctx2 = canvas2.getContext("2d");
const slider2 = document.getElementById("pollutionSlider2");
const ozoneText2 = document.getElementById("ozoneText2");

let pollution2 = 0;

// PARTICLES (CFC)
const particles2 = [];
const numParticles2 = 60;

// Initialize particles
for (let i = 0; i < numParticles2; i++) {
  particles2.push({
    x: Math.random() * canvas2.width,
    y: canvas2.height + Math.random() * 400,
    speed: 1 + Math.random() * 2,
    radius: 2 + Math.random() * 3
  });
}

// DRAW SIMULATION
function drawOzoneSimulation() {
  ctx2.clearRect(0, 0, canvas2.width, canvas2.height);

  // Draw Earth
  ctx2.beginPath();
  ctx2.arc(canvas2.width / 2, canvas2.height * 0.75, 60, 0, Math.PI * 2);
  ctx2.fillStyle = "#2ecc71";
  ctx2.fill();

  // Draw Ozone Layer
  let ozoneOpacity = Math.max(0, 1 - pollution2 / 100);
  ctx2.beginPath();
  ctx2.arc(canvas2.width / 2, canvas2.height * 0.75, 100, 0, Math.PI * 2);
  ctx2.strokeStyle = `rgba(0,204,255,${ozoneOpacity})`;
  ctx2.lineWidth = 25;
  ctx2.stroke();

  // Draw UV Rays
  for (let i = 0; i < 20; i++) {
    let angle = Math.PI / 4 + i * 0.1;
    ctx2.beginPath();
    ctx2.moveTo(canvas2.width / 2, canvas2.height * 0.75 - 100);
    ctx2.lineTo(canvas2.width / 2 + Math.cos(angle) * 300, canvas2.height * 0.75 - Math.sin(angle) * 300);
    ctx2.strokeStyle = `rgba(255,255,0,${0.2 + 0.8 * pollution2 / 100})`;
    ctx2.lineWidth = 2;
    ctx2.stroke();
  }

  // Draw CFC particles
  particles2.forEach(p => {
    ctx2.beginPath();
    ctx2.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx2.fillStyle = "rgba(255,0,255,0.6)";
    ctx2.fill();
    p.y -= p.speed + pollution2 * 0.05;
    if (p.y < 0) {
      p.y = canvas2.height + Math.random() * 200;
      p.x = Math.random() * canvas2.width;
    }
  });

  requestAnimationFrame(drawOzoneSimulation);
}

// UPDATE POLLUTION LEVEL
function updateOzone2() {
  pollution2 = parseInt(slider2.value);

  if (pollution2 < 20) ozoneText2.textContent = "Ozone is healthy 🌍";
  else if (pollution2 < 50) ozoneText2.textContent = "Warning: ozone thinning ⚠️";
  else if (pollution2 < 80) ozoneText2.textContent = "Danger: ozone hole expanding 🚨";
  else ozoneText2.textContent = "Critical: ecosystems at risk 🔴";
}

// EVENTS
slider2.addEventListener("input", updateOzone2);

// START SIMULATION
drawOzoneSimulation();
updateOzone2();
