console.log("JavaScript is linked and running!"); 

let humanScore = 0;
let computerScore = 0;

    function getRandomInt() {
    return Math.random()
    }

x = getRandomInt();
console.log(x);

    function getComputerChoice() {
    if (x < 0.33) {return ("Rock")} else if (x<0.66) {return ("Paper")} else {return ("Scissors")}
    }

const computerSelection = getComputerChoice();
console.log ("Computer chose is: " + computerSelection);


    function getHumanChoice() {
    let y = prompt ('Choose a number: Rock - 1, Paper - 2 or Scissors - 3')
    if (y == 1) {return ("Rock")} else if (y == 2) {return ("Paper")} else if (y == 3) {return ("Scissors")}
    }
    const humanSelection = getHumanChoice();
    console.log ("Human chose is: " + humanSelection);

// Playing----------------------------------------------------
    function playRound(humanChoice,computerChoice) {  
        
            if (
            (humanChoice === "Rock" && computerChoice === "Scissors") || 
            (humanChoice === "Paper" && computerChoice === "Rock") || 
            (humanChoice === "Scissors" && computerChoice === "Paper")
             ) {return "Human 1-0 Comp"}
                else if (
                (humanChoice === "Rock" && computerChoice === "Paper") || 
                (humanChoice === "Paper" && computerChoice === "Scissors") || 
                (humanChoice === "Scissors" && computerChoice === "Rock")
                ) {return "Human 0-1 Comp"}
                    else {return "Human 1-1 Comp"}

            
    }


console.log (playRound(humanSelection,computerSelection));


