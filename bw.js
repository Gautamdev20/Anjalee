
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

let particles = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

window.addEventListener("resize", resize);
resize();

function celebrate() {
  const colors = [
    "#ff91c5",
    "#b9a0ff",
    "#ffe18b",
    "#9be7d8",
    "#ffffff"
  ];

  for (let i = 0; i < 180; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: -20,
      vx: (Math.random() - 0.5) * 7,
      vy: Math.random() * 5 + 2,
      size: Math.random() * 7 + 3,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 6
    });
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles = particles.filter(
    p => p.y < canvas.height + 20
  );

  particles.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    p.rotation += 0.1;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 1.5);
    ctx.restore();
  });

  requestAnimationFrame(animate);
}

function showMemories() {
  document.getElementById("memories").scrollIntoView({
    behavior: "smooth"
  });

  celebrate();
}

const people = document.querySelectorAll(".person");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15
});

people.forEach(person => observer.observe(person));

animate();
celebrate();
