//coin needs to be flipped by computer
//computer should ask us what our guess is
//we shuold be able to input our guess
//compare answers
//computer tells us right or wrong

let flip = Math.round(Math.random()); //--> heads 1 --> tails
let guess = prompt("Heads(0) or tails(1)?");
console.log("Guess: " + guess, "Flip: " + flip);
guess = guess * 1;

if (guess !== 1 && guess !== 0) {
  console.log("This is invalid. Please enter 0 or 1");
} else if (guess === flip) {
  console.log("You got it!");
} else {
  console.log("You got it wrong!");
}

flip = Math.round(Math.random()); //--> heads 1 --> tails
guess = prompt("Heads(0) or tails(1)?");
console.log("Guess: " + guess, "Flip: " + flip);
guess = guess * 1;

if (guess !== 1 && guess !== 0) {
  console.log("This is invalid. Please enter 0 or 1");
} else if (guess === flip) {
  console.log("You got it!");
} else {
  console.log("You got it wrong!");
}

flip = Math.round(Math.random()); //--> heads 1 --> tails
guess = prompt("Heads(0) or tails(1)?");
console.log("Guess: " + guess, "Flip: " + flip);
guess = guess * 1;

if (guess !== 1 && guess !== 0) {
  console.log("This is invalid. Please enter 0 or 1");
} else if (guess === flip) {
  console.log("You got it!");
} else {
  console.log("You got it wrong!");
}
