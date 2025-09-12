/* step 1
get the computer choice:
`invoke getComputerChoice and it will randomly return :  “rock”, “paper” or “scissors”.
`using Math.radom to get random numbers 
` 1-33  : "rock"
`34-66 : " paper"
`67-100 : "scissor"
*/

function getComputerChoice(){
    let computerChoice= buttonId;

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

    let userInput = buttonId;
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

function playRound(humanSelection,computerSelection){

    if (humanScore >= 5 || computerScore >= 5) {
        return; // ✅ Game already finished
    }

    humanSelection = (getHumanChoice()).toLowerCase();
    computerSelection = getComputerChoice()
    let result = humanSelection + " vs "+ computerSelection;
    let message = 'Game start! What do you choose?';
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
    //show the result
    const roundMessage = document.createElement("p");
    roundMessage.innerText = message;
    resultDiv.appendChild(roundMessage);
    //update the socre
    score.innerText = `Your score: ${humanScore}  Computer Score: ${computerScore}`;
    
    //check for winner
    if(humanScore >= 5 || computerScore >= 5){
        announceWinner()
    }
    return { humanScore, computerScore };
}

function announceWinner(){
    let announcement = "";
    if (humanScore >= 5){
        announcement = "Congratulations! You win the game! First to 5!"
    }else{
        announcement = "Sorry!Computer wins the game."
    }

    //Update announcement in DOM
    const winnerMessage = document.createElement("h2");
    winnerMessage.innerText = announcement;
    resultDiv.appendChild(winnerMessage);

}

//Create three buttons, one for each selection. Add an event listener to the buttons that call your playRound function with the correct playerSelection every time a button is clicked. (you can keep the console.logs for this step)
const rockButton = document.createElement("button");
rockButton.id = 'rock';
rockButton.innerText = "Rock"
const paperButton = document.createElement("button");
paperButton.id = 'paper';
paperButton.innerText = "Paper";
const scissorButton = document.createElement("button");
scissorButton.id = "scissors";
scissorButton.innerText = "Scissors"

const buttonDiv = document.createElement("div");
buttonDiv.id = 'button-container';

const body = document.querySelector('body');
body.appendChild(buttonDiv);
buttonDiv.appendChild(rockButton);
buttonDiv.appendChild(paperButton);
buttonDiv.appendChild(scissorButton);


rockButton.addEventListener("click", playRound);
paperButton.addEventListener("click", playRound);
scissorButton.addEventListener("click", playRound);

const resultDiv = document.createElement("div");
resultDiv.id = "result-container";

body.appendChild(resultDiv);

//score display;
 const scoreContainer = document.createElement('div');
 body.insertBefore(scoreContainer,resultDiv);
 scoreContainer.id = 'score-container'
 const score = document.createElement('p');

 scoreContainer.appendChild(score);

//announce a winner of the game once one player reaches 5 points.



// get the user input value when click the button,and give it to human choice

let buttonId = ""
function buttonClick(e){
    buttonId = e.target.id;
    return buttonId;
}

rockButton.addEventListener("click", buttonClick);
paperButton.addEventListener("click", buttonClick);
scissorButton.addEventListener("click", buttonClick);
