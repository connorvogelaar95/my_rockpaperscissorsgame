function play(playerOption) {
  // options
  let options = ["rock", "paper", "scissors"];
  let computerOption = options[Math.floor(Math.random() * options.length)];

  let message = "";

  // if else to find winner
  if (playerOption === computerOption) {
    message = "Its a draw, you both chose " + playerOption + ".";
  } 
  else if (playerOption === "rock") {
    if (computerOption === "scissors") {
      message = "You win, rock beats scissors.";
    } else {
      message = "You lose, paper beats rock.";
    }
  } 
  else if (playerOption === "paper") {
    if (computerOption === "rock") {
      message = "You win, paper beats rock.";
    } else {
      message = "You lose, scissors beats paper.";
    }
  } 
  else if (playerOption === "scissors") {
    if (computerOption === "paper") {
      message = "You win, scissors beats paper.";
    } else {
      message = "You lose, rock beats scissors.";
    }
  }

  // Display results
  document.getElementById("result").innerText =
    "You picked " + playerOption + ". Computer picked " + computerOption + ". " + message;
}