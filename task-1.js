// Goal: Write a program that simulates a day in the life of
//  a virtual pet! You will set up the rules for how your pet behaves,
//  and then run a sequence of events to see what happens.
// Requirements:
// Set up your pet's stats: Create variables for petName, energy, hunger, and happiness.
//  Give them starting number values (e.g., 50). Note: For hunger,
//  a higher number means they are more hungry!
// Create your action functions:
// feed(): Should decrease hunger and increase energy.
//   Rule: Use an if/else statement to check if hunger is already less than 10.
//   If it is, console.log that the pet refuses to eat!
// play(): Should increase happiness and hunger, but decrease energy.
//   Rule: Use an if/else statement to check if energy is less than 20. 
//   If it is, console.log that the pet is too tired to play.
// sleep(): Should greatly increase energy and slightly increase hunger.
// checkStatus(): Should console.log all of the pet's current stats so you can read them.
// Simulate the Day: * At the very bottom of your code, call your functions in whatever
//   order you want to create a story for the day. (e.g., check stats, feed, play,
//   play again, sleep, check stats).
// Open your terminal and run your program!
let petName = "Max";
let energy = 100;
let hunger = 20;
let happiness = 100;

const feed= () => {
    if (hunger >= 10 && energy <= 90) {
        hunger -= 10;
        energy += 10;
    }
    else {
        console.log(`${petName} is not hungry or too tired to eat.`);}
};

const play = () => {
    if (energy >= 20) {
        energy -= 30;
        happiness += 10;
        if (happiness > 100) {
            happiness = 100;
        }
        hunger += 10;
        if (hunger > 100) {hunger = 100;
        }
    }
    else {
        console.log(`${petName} is too tired to play.`);
    }
};
const sleep = () => {
    if (energy < 100) {
        energy += 50;
        if (energy > 100) {
            energy = 100;
        }
        hunger += 10;
        if (hunger > 100) {
            hunger = 100;
        }
        if (happiness >= 10) {
        happiness -= 10;}
        else {happiness = 0;
        }   
        
    }
    else {
        console.log(`${petName} is not tired.`);
    }
};

const checkStatus = () => {
    console.log(`${petName}'s Status: Energy: ${energy}, Hunger: ${hunger}, Happiness: ${happiness}`);
};

checkStatus();
play();
feed();
sleep();
checkStatus();
play();
play();
play();
play();
checkStatus();
feed();
feed();
feed();
checkStatus();
sleep();
checkStatus();