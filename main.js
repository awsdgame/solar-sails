const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let keys = {};
document.addEventListener("keydown", (e) => keys[e.code] = true);
document.addEventListener("keyup", (e) => keys[e.code] = false);

const wind = { x: 0.05, y: 0 }; // base solar wind
let score = 0;
let gameOver = false;

class Ship {
  constructor() {
    this.x = canvas.width / 2;
    this.y = canvas.height / 2;
    this.angle = 0;
    this.vel = { x: 0, y: 0 };
    this.size = 20;
  }

  update() {
    if (keys["ArrowLeft"]) this.angle -= 0.05;
    if (keys["ArrowRight"]) this.angle += 0.05;
    if (keys["ArrowUp"]) {
      this.vel.x += wind.x * Math.cos(this.angle);
      this.vel.y += wind.x * Math.sin(this.angle);
    }

    this.x += this.vel.x;
    this.y += this.vel.y;

    // screen wrap
    if (this.x > canvas.width) this.x = 0;
    if (this.x < 0) this.x = canvas.width;
    if (this.y > canvas.height) this.y = 0;
    if (this.y < 0) this.y = canvas.height;
  }

  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);
    ctx.beginPath();
    ctx.moveTo(this.size, 0);
    ctx.lineTo(-this.size, -this.size / 2);
    ctx.lineTo(-this.size, this.size / 2);
    ctx.closePath();
    ctx.fillStyle = "#FFD700";
    ctx.fill();
    ctx.restore();
  }
}

class Asteroid {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = -50;
    this.size = 30 + Math.random() * 30;
    this.speed = 1 + Math.random() * 2;
  }

  update() {
    this.y += this.speed;
    if (this.y > canvas.height + this.size) {
      this.y = -50;
      this.x = Math.random() * canvas.width;
    }
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = "#888";
    ctx.fill();
  }
}

const ship = new Ship();
const asteroids = Array.from({ length: 5 }, () => new Asteroid());

function checkCollision() {
  for (let a of asteroids) {
    let dx = ship.x - a.x;
    let dy = ship.y - a.y;
    let dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < ship.size + a.size / 2) {
      gameOver = true;
    }
  }
}

function gameLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (!gameOver) {
    ship.update();
    ship.draw();

    asteroids.forEach(a => {
      a.update();
      a.draw();
    });

    checkCollision();

    score += 1;
    ctx.fillStyle = "white";
    ctx.font = "20px Arial";
    ctx.fillText("Score: " + Math.floor(score / 10), 20, 30);
  } else {
    ctx.fillStyle = "red";
    ctx.font = "50px Arial";
    ctx.fillText("GAME OVER", canvas.width / 2 - 150, canvas.height / 2);
  }

  requestAnimationFrame(gameLoop);
}

gameLoop();
