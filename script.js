const canvas = document.getElementById("c");
const ctx = canvas.getContext("2d");
const sound = new Audio("bubble.mp3");
sound.volume = 1;
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

class firefly {
  constructor(x, y, vx, vy, color, radius) {
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = vy;
    this.color = color;
    this.radius = radius;
  }

  appear() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
  }

  move() {
    this.x += this.vx;
    this.y += this.vy;

    if (this.x + this.radius > canvas.width || this.x - this.radius < 0) {
      this.vx = -this.vx;
    }

    if (this.y + this.radius > canvas.height || this.y - this.radius < 0) {
      this.vy = -this.vy;
    }
  }
}

const colors = ["red", "green", "blue", "yellow", "purple", "white"];
let randomColor = () => {
  return colors[Math.floor(Math.random() * colors.length)];
};


let fireflies = [];
canvas.addEventListener("click", (e) => {
sound.currentTime = 0;
sound.play();
  for(let i = 0; i < 20; i++) {
    let vx = Math.random() * 2 - 1;
    let vy = Math.random() * 2 - 1;
    let color = randomColor();
    let radius = Math.random() * 3 + 2;
    fireflies.push(new firefly(e.clientX,e.clientY,vx,vy,color,radius))
  }
})

function animate() {
  ctx.fillStyle = "rgba(5, 5, 5, 0.11)";
  ctx.fillRect(0,0,canvas.width,canvas.height);
  for(let f of fireflies) {
    f.appear();
    f.move();
  }
  requestAnimationFrame(animate);
}

animate();
