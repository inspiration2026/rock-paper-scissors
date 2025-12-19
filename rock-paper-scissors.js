console.log("JavaScript is linked and running!"); 

let humanScore = 0;
let computerScore = 0;

 // RND & Human choice----------------------------------------------------
        
    function getComputerChoice() {
    const x = Math.random();
    console.log(x);
    if (x < 0.33) {return ("Rock")} else if (x<0.66) {return ("Paper")} else {return ("Scissors")}
    }
        

    function getHumanChoice() {
    let y = prompt ('Choose a number: Rock - 1, Paper - 2 or Scissors - 3')
    if (y === "1") {return ("Rock")} else if (y === "2") {return ("Paper")} else if (y === "3") {return ("Scissors")}
    }
    

       // Playing Round----------------------------------------------------
    function playRound(humanChoice,computerChoice) {  
        console.log (`Human choose: ${humanChoice}` + ` /// ` + `Computer choose: ${computerChoice}`);
            if (
            (humanChoice === "Rock" && computerChoice === "Scissors") || 
            (humanChoice === "Paper" && computerChoice === "Rock") || 
            (humanChoice === "Scissors" && computerChoice === "Paper")
             ) {
                humanScore +=1 ;
                console.log ("Human win this round");
             }
                else if (
                (humanChoice === "Rock" && computerChoice === "Paper") || 
                (humanChoice === "Paper" && computerChoice === "Scissors") || 
                (humanChoice === "Scissors" && computerChoice === "Rock")
                ) {
                    computerScore +=1 ;
                    console.log ("Computer win this round");
                 }
                    else {
                        console.log("It's a tie this round!");
                    }  


        console.log(`Current score - Human: ${humanScore} | Computer: ${computerScore}`); 
    }

// Playing Game----------------------------------------------------
    function playGame (roundsLeft, currentRound = 1) {

        if (roundsLeft === 0) {
              console.log("Game Over");
              console.log(`Final Score - Human: ${humanScore} | Computer: ${computerScore}`);
              if (humanScore>computerScore) {
                console.log ("Human won the game!");
            }
              else if (humanScore<computerScore) {
                console.log ("Computer won the game!");
            }
              else {
                console.log ("It's a draw!");
            }
              return;
        }
    console.log (`--- Round ${currentRound} ---`);
    const computerChoice = getComputerChoice();
    const humanChoice = getHumanChoice();
    playRound(humanChoice,computerChoice);
    playGame (roundsLeft - 1, currentRound + 1);
    }
const askrounds = prompt ("How many rounds do you want to play? (1-10)");
const rounds = Number (askrounds);
playGame(rounds);