function getFlip() {
  let rnd = Math.round(Math.random()); //--> heads 1 --> tails
  return rnd;
}

function getGuess() {
  let guess = prompt("Heads(0) or tails(1)?");
  console.log("Guess: " + guess, "Flip: " + flip);
  guess = guess * 1;
  return guess;
}

function displayResults(flip, guess) {
  if (guess !== 1 && guess !== 0) {
    console.log("This is invalid. Please enter 0 or 1");
  } else if (guess === flip) {
    console.log(
      `Your guess was ${guess}. The answer was ${flip}. You got it right!`
    );
  } else {
    console.log("You got it wrong!");
  }
}

let flip = getFlip();
let guess = getGuess();
displayResults(flip, guess);
flip = getFlip();
guess = getGuess();
displayResults(flip, guess);
flip = getFlip();
guess = getGuess();
displayResults(flip, guess);
