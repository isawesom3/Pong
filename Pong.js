//canvas
let canvas = document.querySelector("#canvas");
let ctx = canvas.getContext("2d");
let width = canvas.width;
let height = canvas.height;
const MAX_COMPUTER_SPEED = 2;

//color of canvas
ctx.fillStyle = "black";
ctx.fillRect(0, 0, width, height);

//make the ball
const BALL_SIZE = 8;
let ballPosition;

//control ball speed
let xSpeed;
let ySpeed;

function initBall() {
  ballPosition = { x: 20, y: 30 };
  xSpeed = 2.5;
  ySpeed = 1.25;
}

//the paddle
const PADDLE_WIDTH = 10;
const PADDLE_HEIGHT = 60;
const PADDLE_OFFSET = 8;

let leftPaddleTop = 10;
let rightPaddleTop = 30;

let leftScore = 0;
let rightScore = 0;
let gameOver = false;

//move the paddles
document.addEventListener("mousemove", e => {
  rightPaddleTop = e.y - canvas.offsetTop;
  rightPaddleTop = Math.max(0, Math.min(height - PADDLE_HEIGHT, rightPaddleTop));
});

//group all drawing code
function draw() {
  //fill canvas with black
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, width, height);

  //everything else is white
  ctx.fillStyle = "white";

  //draw the ball
  ctx.fillRect(ballPosition.x, ballPosition.y, BALL_SIZE, BALL_SIZE);

  //draw the paddles
  ctx.fillRect(
    PADDLE_OFFSET,
    leftPaddleTop,
    PADDLE_WIDTH,
    PADDLE_HEIGHT
  );
  ctx.fillRect(
    width - PADDLE_WIDTH - PADDLE_OFFSET,
    rightPaddleTop,
    PADDLE_WIDTH,
    PADDLE_HEIGHT
  );

  //draw scores
  ctx.font = "30px monospace";
  ctx.textAlign = "left";
  ctx.fillText(leftScore.toString(), 50, 50);
  ctx.textAlign = "right";
  ctx.fillText(rightScore.toString(), width - 50, 50);
}

function followBall() {
  let ball = {
    top: ballPosition.y,
    bottom: ballPosition.y + BALL_SIZE
  };
  let leftPaddle = {
    top: leftPaddleTop,
    bottom: leftPaddleTop + PADDLE_HEIGHT
  };

  if (ball.top < leftPaddle.top) {
    leftPaddleTop -= MAX_COMPUTER_SPEED;
  } else if (ball.bottom > leftPaddle.bottom) {
    leftPaddleTop += MAX_COMPUTER_SPEED;
  }

  leftPaddleTop = Math.max(0, Math.min(height - PADDLE_HEIGHT, leftPaddleTop));
}

//update position of ball
function update() {
  ballPosition.x += xSpeed;
  ballPosition.y += ySpeed;
  followBall();
}

function checkPaddleCollision(ball, paddle) {
  //check if the paddle and the ball overlap vertically and horizontally
  return (
    ball.left < paddle.right &&
    ball.right > paddle.left &&
    ball.top < paddle.bottom &&
    ball.bottom > paddle.top
  );
}

function checkCollision() {
  let ball = {
    left: ballPosition.x,
    right: ballPosition.x + BALL_SIZE,
    top: ballPosition.y,
    bottom: ballPosition.y + BALL_SIZE
  };

  if (ball.left < 0) {
    rightScore++;
    initBall();
    if (rightScore >= 5) gameOver = true;
    return;
  }
  if (ball.right > width) {
    leftScore++;
    initBall();
    if (leftScore >= 5) gameOver = true;
    return;
  }

  let leftPaddle = {
    left: PADDLE_OFFSET,
    right: PADDLE_OFFSET + PADDLE_WIDTH,
    top: leftPaddleTop,
    bottom: leftPaddleTop + PADDLE_HEIGHT
  };
  let rightPaddle = {
    left: width - PADDLE_WIDTH - PADDLE_OFFSET,
    right: width - PADDLE_OFFSET,
    top: rightPaddleTop,
    bottom: rightPaddleTop + PADDLE_HEIGHT
  };

  if (checkPaddleCollision(ball, leftPaddle)) {
    //left paddle collision happened
    xSpeed = Math.abs(xSpeed); //Math.abs so xSpeed isn't negative
  }
  if (checkPaddleCollision(ball, rightPaddle)) {
    //right paddle collision happened
    xSpeed = -Math.abs(xSpeed); //-Math.abs so xSpeed is negative
  }

  if (ball.top < 0 || ball.bottom > height) {
    ySpeed = -ySpeed;
  }
}

function drawGameOver() {
  ctx.fillStyle = "white";
  ctx.font = "30px monospace";
  ctx.textAlign = "center";
  ctx.fillText("GAME OVER", width / 2, height / 2);
}

function gameLoop() {
  draw();
  update();
  checkCollision();

  if (gameOver) {
    draw();
    drawGameOver();
  } else {
    //call this function again after a timeout
    setTimeout(gameLoop, 30);
  }
}

initBall();
gameLoop();
