let balls = [];
let NEAR = 40;
let NEAR2 = NEAR * NEAR;

function setup() {
  createCanvas(600, 400);
  colorMode(HSB, 360, 100, 100);
  noStroke();
  for (let i = 0; i < 30; i++) {
    let x = random(20, width - 20);
    let y = random(20, height - 20);
    let vx = random(-2, 2);
    let vy = random(-2, 2);
    let r = 16;
    balls.push(new Ball(x, y, vx, vy, r));
  }
}

function draw() {
  background(0, 0, 5);

  // 检测哪些球太近
  let removeIndex = [];
  for (let i = 0; i < balls.length; i++) {
    for (let j = i + 1; j < balls.length; j++) {
      let dx = balls[i].x - balls[j].x;
      let dy = balls[i].y - balls[j].y;
      if (dx * dx + dy * dy < NEAR2) {
        removeIndex.push(i);
        removeIndex.push(j);
      }
    }
  }

  // 如果有要删除的球，用新数组保存没被删的
  if (removeIndex.length > 0) {
    let newBalls = [];
    for (let i = 0; i < balls.length; i++) {
      let found = false;
      for (let j = 0; j < removeIndex.length; j++) {
        if (i === removeIndex[j]) {
          found = true;
          break;
        }
      }
      if (!found) newBalls.push(balls[i]);
    }
    balls = newBalls;
  }

  // 更新并画出剩下的球
  for (let i = 0; i < balls.length; i++) {
    balls[i].update();
    balls[i].bounce();
    balls[i].show();
  }
}

class Ball {
  constructor(x, y, vx, vy, r) {
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = vy;
    this.r = r;
    this.col = color(200, 80, 100);
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
  }

  bounce() {
    if (this.x < this.r || this.x > width - this.r) {
      this.vx *= -1;
      this.x = constrain(this.x, this.r, width - this.r);
    }
    if (this.y < this.r || this.y > height - this.r) {
      this.vy *= -1;
      this.y = constrain(this.y, this.r, height - this.r);
    }
  }

  show() {
    fill(this.col);
    circle(this.x, this.y, this.r * 2);
  }
}
