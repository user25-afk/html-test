const ballsWrap = document.getElementById("balls");
const drawBtn = document.getElementById("drawBtn");
const resetBtn = document.getElementById("resetBtn");
const result = document.getElementById("result");
const rollingBall = document.getElementById("rollingBall");

let numbers = Array.from({ length: 45 }, (_, index) => index + 1);
let pickedNumbers = [];
let isDrawing = false;

function getBallColor(number) {
  if (number <= 10) return "#facc15";
  if (number <= 20) return "#60a5fa";
  if (number <= 30) return "#fb7185";
  if (number <= 40) return "#a3e635";
  return "#c084fc";
}

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function createMovingBalls() {
  ballsWrap.innerHTML = "";

  numbers.forEach((number) => {
    const ball = document.createElement("div");
    ball.className = "ball";
    ball.textContent = number;
    ball.style.background = getBallColor(number);

    // 원형 유리 안에 자연스럽게 퍼지도록 랜덤 좌표 생성
    const angle = randomBetween(0, Math.PI * 2);
    const radius = randomBetween(30, 150);
    const center = 195;
    const x = center + Math.cos(angle) * radius - 21;
    const y = center + Math.sin(angle) * radius - 21;

    ball.style.left = `${x}px`;
    ball.style.top = `${y}px`;
    ball.style.animationDelay = `${randomBetween(0, 1)}s`;
    ballsWrap.appendChild(ball);
  });
}

function pickNumber() {
  if (isDrawing || numbers.length === 0) return;

  isDrawing = true;
  drawBtn.disabled = true;

  const randomIndex = Math.floor(Math.random() * numbers.length);
  const picked = numbers.splice(randomIndex, 1)[0];
  pickedNumbers.push(picked);

  rollingBall.className = "rolling-ball";
  rollingBall.textContent = picked;
  rollingBall.style.background = getBallColor(picked);
  rollingBall.classList.remove("hidden");

  // animation 재실행을 위한 강제 리플로우
  void rollingBall.offsetWidth;
  rollingBall.classList.add("roll");

  setTimeout(() => {
    addResultBall(picked);
    createMovingBalls();

    rollingBall.classList.add("hidden");
    rollingBall.classList.remove("roll");

    isDrawing = false;
    drawBtn.disabled = false;

    if (numbers.length === 0) {
      drawBtn.disabled = true;
      drawBtn.textContent = "모든 번호가 나왔습니다";
    }
  }, 1000);
}

function addResultBall(number) {
  const ball = document.createElement("div");
  ball.className = "result-ball";
  ball.textContent = number;
  ball.style.background = getBallColor(number);
  result.appendChild(ball);
}

function resetLotto() {
  numbers = Array.from({ length: 45 }, (_, index) => index + 1);
  pickedNumbers = [];
  isDrawing = false;
  result.innerHTML = "";
  rollingBall.className = "rolling-ball hidden";
  drawBtn.disabled = false;
  drawBtn.textContent = "번호 하나 뽑기";
  createMovingBalls();
}

drawBtn.addEventListener("click", pickNumber);
resetBtn.addEventListener("click", resetLotto);

createMovingBalls();
