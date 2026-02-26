let score = JSON.parse(localStorage.getItem('score')) || {
  wins: 0,
  losses: 0,
  ties: 0
};

updateScoreElement();



document.querySelector('.js-rock-button')
  .addEventListener('click', () => {
    playGame('rock');
  });

document.querySelector('.js-paper-button')
  .addEventListener('click', () => {
    playGame('paper');
  });

document.querySelector('.js-scissors-button')
  .addEventListener('click', () => {
    playGame('scissors');
  });

e = addEventListener("keypress", (event) => {
  if (event.key == 'r') playGame('rock');
  else if (event.key == 'p') playGame('paper')
  else if (event.key == 's') playGame('scissors')
})

  /*
  Add an event listener
  if the user presses the key r => play rock
  if the user presses the key p => play paper
  if the user presses the key s => play scissors
  */



function playGame(playerMove) {
  const computerMove = pickComputerMove();

  let result = 'still ongoing';
  let me = ''
  let comp = ''
  if (playerMove == 'rock'){
    me = '✊'
    if (computerMove == 'rock') {score.ties++;result = "TIIIE";comp = '✊'}
    else if (computerMove == 'scissors')
        {score.wins++;result = "YOUUU WIIIIIIIIN";comp = '✌️'}
    else {score.losses++;result ="YOU LOOOST HAHAHAHAHAH";comp = '✋'}
  }

  else if (playerMove == 'scissors'){
    me = '✌️'
    
    if (computerMove == 'scissors'){score.ties++;result = "TIIIE";comp = '✌️';}
    else if (computerMove == 'paper')
        {score.wins++;result = "YOUUU WIIIIIIIIN";comp = '✋'}
    else {score.losses++;result ="YOU LOOOST HAHAHAHAHAH";comp = '✊'}
  }
  else{
    me = '✋'
    
    if (computerMove == 'paper'){score.ties++;result = "TIIIE GET YOU NEXT TIME";comp = '✋'}
    
    else if (computerMove == 'rock')
        {score.wins++;result = "YOUUU WIIIIIIIIN";comp = '✊'}
    else {score.losses++;result ="YOU LOOOST HAHAHAHAHAH";comp = '✌️';}
  }
  document.querySelector('.js-result').innerHTML = result
  document.querySelector('.js-moves').innerHTML = `you => ${me} vs ${comp} <= computer`
  updateScoreElement()
  // calculate result
  // update the score and store it using localStorage.setItem
  // show the new score and the updated images using "document.querySelector"

}

function updateScoreElement() {
  document.querySelector('.js-score')
    .innerHTML = `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`;
    
}

function pickComputerMove() {
  const randomNumber = Math.random();

  let computerMove = '';

  if (randomNumber < 1 / 3) {
    computerMove = 'rock';
  } else if (randomNumber >= 1 / 3 && randomNumber < 2 / 3) {
    computerMove = 'paper';
  } else  {
    computerMove = 'scissors';
  }

  return computerMove;
}