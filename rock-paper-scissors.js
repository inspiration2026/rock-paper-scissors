console.log("JavaScript is linked and running!"); 

let humanScore = 0;
let computerScore = 0;
// DOM manipulation----------
const btn1 = document.querySelector("#btn1");
const btn2 = document.querySelector("#btn2");
const btn3 = document.querySelector("#btn3");

const score = document.querySelector(".score");

const roundChoices = document.createElement("div");
roundChoices.classList.add("bottomText");
score.appendChild(roundChoices);

const roundResult = document.createElement("div");
roundResult.classList.add("bottomText");
score.appendChild(roundResult);

const currentScore = document.createElement("div");
currentScore.classList.add("bottomText");
score.appendChild(currentScore);



 // RND & Human choice----------------------------------------------------
        
    function getComputerChoice() {
    const x = Math.random();
    console.log(x);
    if (x < 0.33) {return ("Rock")} else if (x<0.66) {return ("Paper")} else {return ("Scissors")}
    }

btn1.addEventListener ("click",  () => {
    humanChoice = "Rock";
    const computerChoice = getComputerChoice();                                    
    playRound(humanChoice,computerChoice);
});
btn2.addEventListener ("click",  () => {
    humanChoice = "Paper";
    const computerChoice = getComputerChoice(); 
    playRound(humanChoice,computerChoice);
});
btn3.addEventListener ("click",  () => {
    humanChoice = "Scissors";
    const computerChoice = getComputerChoice(); 
    playRound(humanChoice,computerChoice);
});


    

       // Playing Round----------------------------------------------------
    function playRound(humanChoice,computerChoice) {  
        roundChoices.textContent = (`Human choose: ${humanChoice}` + ` /// ` + `Computer choose: ${computerChoice}`);
            if (
            (humanChoice === "Rock" && computerChoice === "Scissors") || 
            (humanChoice === "Paper" && computerChoice === "Rock") || 
            (humanChoice === "Scissors" && computerChoice === "Paper")
             ) {
                humanScore +=1 ;
                roundResult.textContent = ("You win this round");
                roundResult.setAttribute ("style", "color: rgb(14, 192, 14)")
             }
                else if (
                (humanChoice === "Rock" && computerChoice === "Paper") || 
                (humanChoice === "Paper" && computerChoice === "Scissors") || 
                (humanChoice === "Scissors" && computerChoice === "Rock")
                ) {
                    computerScore +=1 ;
                    roundResult.textContent = ("Computer win this round");
                    roundResult.setAttribute ("style", "color: rgba(190, 22, 22, 1)")
                 }
                    else {
                        roundResult.textContent = ("It's a tie this round!");
                        roundResult.setAttribute ("style", "color: rgb(32, 149, 164)")
                    }  


        currentScore.textContent = (`Current score - Human: ${humanScore} | Computer: ${computerScore}`); 

        if (humanScore === 5) {
            roundChoices.textContent = ('');
            roundResult.textContent = ("Game Finished. You WON !!!");
            roundResult.setAttribute ("style", "color: rgb(14, 192, 14)");
            currentScore.textContent = (`Final score - Human: ${humanScore} | Computer: ${computerScore}`); 
            humanScore = 0, computerScore = 0;

        }
            else if (computerScore === 5) {
                roundChoices.textContent = ('');
                roundResult.textContent = ("Game Finished. You LOST !!!");
                roundResult.setAttribute ("style", "color: rgba(190, 22, 22, 1)");
                currentScore.textContent = (`Final score - Human: ${humanScore} | Computer: ${computerScore}`); 
                humanScore = 0, computerScore = 0;
            }
    }

