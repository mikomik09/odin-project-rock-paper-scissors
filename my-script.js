/* step 1
get the computer choice:
`invoke getComputerChoice and it will randomly return :  “rock”, “paper” or “scissors”.
`using Math.radom to get random numbers 
` 1-33  : "rock"
`34-66 : " paper"
`67-100 : "scissor"
*/

function getComputerChoice(){
    let computerChoice= '';

    let randomNum = Math.floor(Math.random()* 100) + 1

    if(randomNum >= 1 && randomNum < 33){
        return computerChoice = "rock";
    }else if (randomNum >= 33 && randomNum < 66){
        return computerChoice = "paper";
    }else{
        return computerChoice = "scissors";
    }
}

/* step 2
get the human choice
invoke getHumanChoice 
ask user to enter rock, papar or scissors;
take the userInput and return it with variable humanChoice
*/

function getHumanChoice(){
    let userInput = prompt("Please enter your choice(rock, paper or scissors): ");
    let humanChoice = userInput;
    return humanChoice;
}

/** step 3
 * declare the players score variables
 * create a variable humanScore
 * create a variable computerScore
 * value is 0
 */

let humanScore = 0;
let computerScore = 0;

/** step 4
 *  the logic to play one single round
 * invoke playRound 
 * enter humanChoice and computerChoice as argument
 * humanChoice is case - insensitive
 * if human wins : return : You win! Paper beats Rock;
 * if human loses: return : Oh oh! You lost! Paper beats Rock;
 */

function playRound(humanSelection, computerSelection){
    humanSelection = (getHumanChoice()).toLowerCase();
    computerSelection = getComputerChoice()
    let result = humanSelection + " vs "+ computerSelection;
    let message = '';

    switch(result){
        case 'paper vs rock':
        case 'rock vs scissors':
        case "scissors vs paper":
            humanScore++;
            message = `You win this Round! ${humanSelection} beats ${computerSelection}!`;
            break;

        case 'paper vs paper':
        case 'rock vs rock':
        case 'scissors vs scissors':
            message = "Oh oh! You tie!"
            break;

        case 'paper vs scissors':
        case 'rock vs paper':
        case "scissors vs rock":
            computerScore++;
            message = `Oh no! You lose this round! ${computerSelection} beats ${humanSelection}!`;
    }

    console.log(message);
}

/**step 5
 * play the entire game(multiple rounds);
 * invoke playGame;
 * invoke playRound in playGame 5 times;
 */

function playGame (){
    for(let i = 0; i< 5 ; i++){
        playRound();
    }
    let finalMessage = '';
    if(humanScore > computerScore){
        finalMessage = "You beat the computer in 5 round games! Congratulation!"
    }else{
        finalMessage = "Sorry! Computer beats you!"
    }

    console.log(finalMessage);
}