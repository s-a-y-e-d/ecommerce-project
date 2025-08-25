let score = JSON.parse(localStorage.getItem('score')) || {
  win:0,
  lose:0,
  tie:0
}



updateScore();


function getResult(playerMove){
  const computerMove = pickComputerMove();
  let result = '';

  if(playerMove == 'rock'){
    if (computerMove === 'rock') {
      result = 'Tie.';
      score.tie = score.tie +1;
    } else if (computerMove === 'paper') {
      result = 'You lose.';
      score.lose = score.lose +1;
    } else if (computerMove === 'scissors') {
      result = 'You win.';
      score.win = score.win +1;
    }

  }else if (playerMove == 'paper'){
    if (computerMove === 'rock') {
      result = 'You win.';
      score.win = score.win +1;
    } else if (computerMove === 'paper') {
      result = 'Tie.';
      score.tie = score.tie +1;
    } else if (computerMove === 'scissors') {
      result = 'You lose.';
      score.lose = score.lose +1;
    }

  }else if (playerMove == 'scissors'){
    if (computerMove === 'rock') {
      result = 'You lose.';
      score.lose = score.lose +1;
    } else if (computerMove === 'paper') {
      result = 'You win.';
      score.win = score.win +1;
    } else if (computerMove === 'scissors') {
      result = 'Tie.';
      score.tie = score.tie +1;
    }
  }
  

  localStorage.setItem('score', JSON.stringify(score));

  document.querySelector('.js-result').innerText = `${result}`;

  document.querySelector('.js-move').innerHTML = `You <img class="move-icon" src="${playerMove}-emoji.png"> - <img class="move-icon" src="${computerMove}-emoji.png"> Computer`;

  updateScore();
}


const rockBtn = document.querySelector('.js-rock-btn');
const paperBtn = document.querySelector('.js-paper-btn');
const scissorsBtn = document.querySelector('.js-scissors-btn');
const resetBtn = document.querySelector('.js-reset-score-button');
const autoPlayBtn = document.querySelector('.js-auto-play-btn');

rockBtn.addEventListener('click', () => getResult('rock'));
paperBtn.addEventListener('click', () => getResult('paper'));
scissorsBtn.addEventListener('click', () => getResult('scissors'));

resetBtn.addEventListener('click', () => {
  resetScore();
  localStorage.removeItem('score');
  updateScore();
});

document.body.addEventListener('keydown', (event) => {
if (event.key === 'r'){
  getResult('rock');
}else if(event.key === 'p') {
  getResult('paper');
}else if(event.key === 's') {
  getResult('scissors');
}
})

autoPlayBtn.addEventListener('click', () => autoPlay());

function pickComputerMove(){
  const randomNumber = Math.random();
  let computerMove = '';

  if (randomNumber >= 0 && randomNumber < 1 / 3) {
    computerMove = 'rock';
  } else if (randomNumber >= 1 / 3 && randomNumber < 2 / 3) {
    computerMove = 'paper';
  } else if (randomNumber >= 2 / 3 && randomNumber < 1) {
    computerMove = 'scissors';
  }
  return computerMove;
}

function resetScore (){
  score.lose = 0;
  score.tie = 0;
  score.win = 0;
}

function updateScore(){
  document.querySelector('.js-score')
    .innerText = `Wins:${score.win}, Losses:${score.lose}, Ties:${score.tie}`;
}

let autoPlaying = false;
let intervalId;

function autoPlay() {
  if(!autoPlaying){
    intervalId = setInterval(() => {
      playerMove = pickComputerMove();

      getResult(playerMove);
  }, 1000);
  autoPlaying = true;

  }else {
    clearInterval(intervalId);
    autoPlaying = false;
  }
}
