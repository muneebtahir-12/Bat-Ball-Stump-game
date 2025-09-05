    let score = JSON.parse(localStorage.getItem('score')) || { win: 0, lost: 0, tie: 0 };
    // Computer choice generator
    function generateCompChoice() {
      const choices = ["bat", "ball", "stump"];
      return choices[Math.floor(Math.random() * 3)];
    }
    // Decide result
    function createResult(user, comp) {
      if (user === comp) {
        score.tie++;
        return "It's a Tie!";
      }
      if (
        (user === "bat" && comp === "ball") ||
        (user === "ball" && comp === "stump") ||
        (user === "stump" && comp === "bat")
      ) {
        score.win++;
        return "You Win 🎉";
      } else {
        score.lost++;
        return "Computer Wins 🤖";
      }
    }
    // Main function to play
    function playGame(userChoice) {
      const compChoice = generateCompChoice();
      const result = createResult(userChoice, compChoice);
      display(userChoice, compChoice, result);
    }
    // Display results
    function display(uChoice, cChoice, result) {
      localStorage.setItem("score", JSON.stringify(score));
      document.querySelector(".user-move").innerText = `Your Choice: ${uChoice}`;
      document.querySelector(".comp-move").innerText = `Computer's Choice: ${cChoice}`;
      document.querySelector(".result").innerText = `Result: ${result}`;
      document.querySelector(".score").innerText =
        `Wins: ${score.win} | Losses: ${score.lost} | Ties: ${score.tie}`;
    }
    //` Reset score
    function resetScore() {
      score = { win: 0, lost: 0, tie: 0 };
      localStorage.setItem("score", JSON.stringify(score));
      display("", "", "Score Reset ✅");
    }

    // Show initial score
    display();