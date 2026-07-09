const gameArea = document.getElementById("game-area");
const paddle = document.getElementById("paddle");
const ball = document.getElementById("ball");

const gameWidth = gameArea.clientWidth;
const gameHeight = gameArea.clientHeight;

const paddleWidth = paddle.clientWidth;
const paddleHeight = paddle.clientHeight;
const paddleBottom = 24;
const paddleSpeed = 7;

const ballSize = ball.clientWidth;
const ballSpeed = 4;

let paddleX = (gameWidth - paddleWidth) / 2;
let ballX = (gameWidth - ballSize) / 2;
let ballY = 200;
let ballVelocityX = ballSpeed;
let ballVelocityY = -ballSpeed;

let isLeftKeyPressed = false;
let isRightKeyPressed = false;

function updatePaddlePosition() {
  paddle.style.left = `${paddleX}px`;
}

function updateBallPosition() {
  ball.style.left = `${ballX}px`;
  ball.style.top = `${ballY}px`;
}

function movePaddle() {
  if (isLeftKeyPressed) {
    paddleX -= paddleSpeed;
  }

  if (isRightKeyPressed) {
    paddleX += paddleSpeed;
  }

  if (paddleX < 0) {
    paddleX = 0;
  }

  if (paddleX > gameWidth - paddleWidth) {
    paddleX = gameWidth - paddleWidth;
  }

  updatePaddlePosition();
}

function moveBall() {
  ballX += ballVelocityX;
  ballY += ballVelocityY;

  if (ballX <= 0) {
    ballX = 0;
    ballVelocityX *= -1;
  }

  if (ballX + ballSize >= gameWidth) {
    ballX = gameWidth - ballSize;
    ballVelocityX *= -1;
  }

  if (ballY <= 0) {
    ballY = 0;
    ballVelocityY *= -1;
  }

  const paddleTop = gameHeight - paddleBottom - paddleHeight;
  const ballBottom = ballY + ballSize;
  const ballRight = ballX + ballSize;
  const isBallOnPaddleX = ballRight >= paddleX && ballX <= paddleX + paddleWidth;
  const isBallOnPaddleY = ballBottom >= paddleTop && ballY <= paddleTop + paddleHeight;
  const isBallMovingDown = ballVelocityY > 0;

  if (isBallOnPaddleX && isBallOnPaddleY && isBallMovingDown) {
    ballY = paddleTop - ballSize;
    ballVelocityY *= -1;
  }

  if (ballY > gameHeight) {
    ballX = (gameWidth - ballSize) / 2;
    ballY = 200;
    ballVelocityX = ballSpeed;
    ballVelocityY = -ballSpeed;
  }

  updateBallPosition();
}

function gameLoop() {
  movePaddle();
  moveBall();
  requestAnimationFrame(gameLoop);
}

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    isLeftKeyPressed = true;
  }

  if (event.key === "ArrowRight") {
    isRightKeyPressed = true;
  }
});

document.addEventListener("keyup", (event) => {
  if (event.key === "ArrowLeft") {
    isLeftKeyPressed = false;
  }

  if (event.key === "ArrowRight") {
    isRightKeyPressed = false;
  }
});

updatePaddlePosition();
updateBallPosition();
gameLoop();
