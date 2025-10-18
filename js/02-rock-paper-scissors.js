// 1. Collecting user's choice
let userChoice = prompt('Please type rock, paper, or scissors:').toLowerCase();

// 6. Input validation
if (userChoice !== 'rock' && userChoice !== 'paper' && userChoice !== 'scissors') {
    alert('Invalid choice! Please refresh and type rock, paper, or scissors.');
} else {

    // 2. Computer makes a choice
    let randomNum = Math.floor(Math.random() * 3); // random 0, 1, or 2 (0<=numner<3 then round off)

    // 3. Resetting the string value
    let computerChoice;
    if (randomNum === 0) {
        computerChoice = 'rock';
    } 
    else if (randomNum === 1) {
        computerChoice = 'paper';
    } 
    else {
        computerChoice = 'scissors';
    }

    // 4 & 5. Determine the winner or tie
    if (userChoice === computerChoice) {
        alert(`You chose ${userChoice}, and the computer chose ${computerChoice}.\nIt's a tie!`);
    } 
    else if (
        (userChoice === 'rock' && computerChoice === 'scissors') ||
        (userChoice === 'paper' && computerChoice === 'rock') ||
        (userChoice === 'scissors' && computerChoice === 'paper')
    ) {
        alert(`You chose ${userChoice}, and the computer chose ${computerChoice}. \nYou win!`);
    } 
    else {
        alert(`You chose ${userChoice}, and the computer chose ${computerChoice}. \nComputer wins!`);
    }
}
document.write('Please refresh to play the rock, paper, scissors game.')