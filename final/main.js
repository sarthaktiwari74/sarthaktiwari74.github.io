const phoneNumber = document.querySelector("#phone-number");
const back = document.querySelector("#back");
const submit = document.querySelector("#submit");
const message = document.querySelector("#message");
const balls = [];

for (const key of document.querySelectorAll(".key:not(.symbol)")) {
  const input = key.querySelector("input");
  const face = key.querySelector(".face");
  const ball = { face: face, x: 0, y: 0, velX: 2, velY: -2, size: 40 };

  face.style.animation = "none";
  face.style.bottom = "auto";

  input.onchange = function () {
    if (input.checked) {
      const spot = key.getBoundingClientRect();
      ball.x = spot.left;
      ball.y = spot.top;
      ball.velX = Math.random() * 2 + 1;
      ball.velY = -(Math.random() * 2 + 1);
      ball.size = 40;

      if (ball.x > window.innerWidth / 2) {
        ball.velX = -ball.velX;
      }

      face.style.position = "fixed";

      balls.push(ball);
      draw(ball);
    } else {
      balls.splice(balls.indexOf(ball), 1);
      if (phoneNumber.value.length < 10) {
        phoneNumber.value += input.value;
      }

      if (phoneNumber.value.length === 10) {
        submit.disabled = false;
        balls.length = 0;

        for (const k of document.querySelectorAll(".key:not(.symbol)")) {
          const kInput = k.querySelector("input");
          const kFace = k.querySelector(".face");
          kInput.checked = false;
          kInput.disabled = true;
          kFace.style.position = "";
          kFace.style.left = "";
          kFace.style.top = "";
          kFace.style.fontSize = "";
        }
      }
      
      face.style.position = "";
      face.style.left = "";
      face.style.top = "";
      face.style.fontSize = "";
    }
  };
}

function draw(ball) {
  ball.face.style.left = ball.x + "px";
  ball.face.style.top = ball.y + "px";
  ball.face.style.fontSize = ball.size + "px";
}

function shrink(ball) {
  if (ball.size > 22) {
    ball.size -= 2;
  }
}

function grow(ball) {
  if (ball.size < 60) {
    ball.size += 10;
  }
}

function update(ball) {
  ball.x += ball.velX;
  ball.y += ball.velY;

  const right = window.innerWidth - ball.face.offsetWidth;
  const bottom = window.innerHeight - ball.face.offsetHeight;

 if (ball.x <= 0) {
    ball.x = 0;
    ball.velX = -ball.velX;
    shrink(ball);
  }

  if (ball.x >= right) {
    ball.x = right;
    ball.velX = -ball.velX;
    shrink(ball);
  }

  if (ball.y <= 0) {
    ball.y = 0;
    ball.velY = -ball.velY;
    shrink(ball);
  }

  if (ball.y >= bottom) {
    ball.y = bottom;
    ball.velY = -ball.velY;
    shrink(ball);
  }
}

function collisionDetect(a, b) {
  const dx = (a.x + a.face.offsetWidth / 2) - (b.x + b.face.offsetWidth / 2);
  const dy = (a.y + a.face.offsetHeight / 2) - (b.y + b.face.offsetHeight / 2);
  const distance = Math.sqrt(dx * dx + dy * dy);

  if (distance < (a.face.offsetWidth + b.face.offsetWidth) / 2) {
    grow(a);
    grow(b);

    if (Math.abs(dx) > Math.abs(dy)) {
      if (dx > 0) {
        a.velX = Math.abs(a.velX);
        b.velX = -Math.abs(b.velX);
        a.x += 12;
        b.x -= 12;
      } else {
        a.velX = -Math.abs(a.velX);
        b.velX = Math.abs(b.velX);
        a.x -= 12;
        b.x += 12;
      }
    } else {
      if (dy > 0) {
        a.velY = Math.abs(a.velY);
        b.velY = -Math.abs(b.velY);
        a.y += 12;
        b.y -= 12;
      } else {
        a.velY = -Math.abs(a.velY);
        b.velY = Math.abs(b.velY);
        a.y -= 12;
        b.y += 12;
      }
    }
  }
}

function loop() {
  for (const ball of balls) {
    update(ball);
    draw(ball);
  }

  for (let i = 0; i < balls.length; i++) {
    for (let j = i + 1; j < balls.length; j++) {
      collisionDetect(balls[i], balls[j]);
    }
  }

  requestAnimationFrame(loop);
}

loop();

submit.onclick = function () {
  message.textContent = "Phone number successfully entered!";
  phoneNumber.value = "";
  submit.disabled = true;
  balls.length = 0;

  for (const k of document.querySelectorAll(".key:not(.symbol)")) {
    const kInput = k.querySelector("input");
    const kFace = k.querySelector(".face");
    kInput.checked = false;
    kInput.disabled = false;
    kFace.style.position = "";
    kFace.style.left = "";
    kFace.style.top = "";
    kFace.style.fontSize = "";
  }
};

back.onclick = function () {
  phoneNumber.value = phoneNumber.value.slice(0, -1);
  submit.disabled = true;

  for (const k of document.querySelectorAll(".key:not(.symbol)")) {
    k.querySelector("input").disabled = false;
  }
};