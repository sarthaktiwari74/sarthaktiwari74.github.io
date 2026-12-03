const playfield = document.querySelector("#playfield");
const balls = [];

for (const key of document.querySelectorAll(".key:not(.symbol)")) {
  const input = key.querySelector("input");
  const face = key.querySelector(".face");
  const ball = { face: face, x: 0, y: 0, velX: 2, velY: -2 };

  face.style.animation = "none";
  face.style.bottom = "auto";

  input.onchange = function () {
    if (input.checked) {
      ball.x = key.offsetLeft;
      ball.y = key.offsetTop;
      ball.velX = 2;
      ball.velY = -2;

      if (ball.x > playfield.clientWidth / 2) {
        ball.velX = -2;
      }

      balls.push(ball);
      draw(ball);
    } else {
      balls.splice(balls.indexOf(ball), 1);
      face.style.left = "";
      face.style.top = "";
    }
  };
}

function draw(ball) {
  ball.face.style.left = ball.x + "px";
  ball.face.style.top = ball.y + "px";
}

function update(ball) {
  ball.x += ball.velX;
  ball.y += ball.velY;
}

function loop() {
  for (const ball of balls) {
    update(ball);
    draw(ball);
  }

  requestAnimationFrame(loop);
}

loop();

function update(ball) {
  ball.x += ball.velX;
  ball.y += ball.velY;

  const right = playfield.clientWidth - ball.face.offsetWidth;
  const bottom = playfield.clientHeight - ball.face.offsetHeight;

  if (ball.x <= 0) {
    ball.x = 0;
    ball.velX = 2;
  }

  if (ball.x >= right) {
    ball.x = right;
    ball.velX = -2;
  }

  if (ball.y <= 0) {
    ball.y = 0;
    ball.velY = 2;
  }

  if (ball.y >= bottom) {
    ball.y = bottom;
    ball.velY = -2;
  }
}