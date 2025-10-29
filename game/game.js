const canvas = document.getElementById('snake');
const ctx = canvas.getContext('2d');
const box = 20; // tamanho dos quadrados
let snake = [{ x: 10, y: 10 }];
let direction = 'right';
let food = {
  x: Math.floor(Math.random() * (canvas.width / box)),
  y: Math.floor(Math.random() * (canvas.height / box))
};
let score = 0;
let gameOver = false;

// Controlar direção
document.addEventListener('keydown', event => {
  if (event.key === 'ArrowUp' && direction !== 'down') direction = 'up';
  else if (event.key === 'ArrowDown' && direction !== 'up') direction = 'down';
  else if (event.key === 'ArrowLeft' && direction !== 'right') direction = 'left';
  else if (event.key === 'ArrowRight' && direction !== 'left') direction = 'right';
});

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Desenhar comida
  ctx.fillStyle = 'red';
  ctx.fillRect(food.x * box, food.y * box, box, box);

  // Desenhar cobrinha
  for (let i = 0; i < snake.length; i++) {
    ctx.fillStyle = i === 0 ? 'lime' : 'green';
    ctx.fillRect(snake[i].x * box, snake[i].y * box, box, box);
  }

  // Atualizar posição da cabeça
  let head = { ...snake[0] };
  if (direction === 'up') head.y -= 1;
  if (direction === 'down') head.y += 1;
  if (direction === 'left') head.x -= 1;
  if (direction === 'right') head.x += 1;

  // Fim de jogo: colisão com borda
  if (
    head.x < 0 || head.x >= canvas.width / box ||
    head.y < 0 || head.y >= canvas.height / box
  ) {
    gameOver = true;
    showGameOver();
    return;
  }

  // Fim de jogo: colisão com o próprio corpo
  for (let i = 0; i < snake.length; i++) {
    if (head.x === snake[i].x && head.y === snake[i].y) {
      gameOver = true;
      showGameOver();
      return;
    }
  }

  // Comer comida
  if (head.x === food.x && head.y === food.y) {
    snake.unshift(head);
    score += 1;
    document.getElementById('score').textContent = 'Pontuação: ' + score;
    food = {
      x: Math.floor(Math.random() * (canvas.width / box)),
      y: Math.floor(Math.random() * (canvas.height / box))
    };
  } else {
    snake.pop();
    snake.unshift(head);
  }
}

function showGameOver() {
  ctx.fillStyle = 'white';
  ctx.font = '40px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('Game Over!', canvas.width / 2, canvas.height / 2);
  ctx.font = '20px Arial';
  ctx.fillText('Pontuação final: ' + score, canvas.width / 2, canvas.height / 2 + 30);
}

function gameLoop() {
  if (!gameOver) {
    draw();
    setTimeout(gameLoop, 100);
  }
}

gameLoop();