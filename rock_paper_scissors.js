const getUserChoice = userInput => {userInput = userInput.toLowerCase();
 if (userInput === 'rock'||userInput === 'paper' || userInput === 'scissors' || userInput === 'bomb'){
 return userInput
}
else { return 'Only Rock, Paper and Scissors are able.'}
};
function getComputerChoice(){
  let randownNumber = Math.floor(Math.random() * 3);
  if (randownNumber === 0){
    return 'rock';
  } 
  else if (randownNumber === 1){
    return 'paper';
  }
  else if (randownNumber === 2){
    return 'scissors';
  }
}
function determineWinner(userChoice,computerChoice){
  if (userChoice === 'bomb') {
  return 'You won with the secret cheat code!';
}
  if (userChoice === computerChoice) {
  return 'Tie';
}
  else if(userChoice === 'rock'){
    if(computerChoice === 'paper'){
      return 'Computer Won'
    }
    else if(computerChoice === 'scissors'){
      return ' You Won!'
    }
  }
  else if(userChoice === 'paper'){
    if(computerChoice === 'scissors'){
      return 'Computer Won'
    }
    else if (computerChoice === 'rock'){
      return ' You Won!'
    }
  }
  else if(userChoice === 'scissors'){
    if (computerChoice === 'rock'){
      return 'Computer Won'
    }
    else if(computerChoice === 'paper'){
      return ' You Won!'
    }
  }
}

function playGame(){
  const userChoice = getUserChoice('scissors')
  const computerChoice = getComputerChoice()
  console.log(userChoice)
  console.log(computerChoice)
  console.log(determineWinner(userChoice, computerChoice))
}
playGame();
