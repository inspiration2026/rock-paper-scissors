console.log("JavaScript is linked and running!"); 

function getRandomInt() {
    return Math.random()
}

x = getRandomInt();
console.log(x);

        function getComputerChoice() {
        if (x < 0.33) {return ("Rock")} else if (x<0.66) {return ("Papper")} else {return ("Scissors")}
        }

    
console.log ("Computer chose is: " + getComputerChoice());


function getHumanChoice() {
      let y = prompt ('Choose a number: Rock - 1, Papper - 2 or Scissors - 3')
      if (y == 1) {return ("Rock")} else if (y == 2) {return ("Papper")} else if (y == 3) {return ("Scissors")}
}
console.log ("Human chose is: " + getHumanChoice());