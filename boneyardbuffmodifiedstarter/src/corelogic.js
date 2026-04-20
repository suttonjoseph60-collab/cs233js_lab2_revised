// edited by Joseph Sutton, 4/18/2026 for lab 3 pt1.

// -------------------- Core Logic --------------------
// Domino object constructor used in gameLogic object

/**
 * Creates a new Domino object.
 * @param {number} leftPips - The number of pips on the left half of the domino.
 * @param {number} rightPips - The number of pips on the right half of the domino.
 * @returns {void}
 */

import { STARTING_LIVES } from "./constants.js";

export function Domino(leftPips, rightPips) { // Constructor function for creating a new Domino object with left and right pip counts
  this.leftPips = leftPips; // Assign the leftPips parameter to the leftPips property of the Domino object
  this.rightPips = rightPips; // Assign the rightPips parameter to the rightPips property of the Domino object
}

export const gameLogic = { // The gameLogic object encapsulates all the core data and functions related to the game state and mechanics
  boneyard: [],// Array to hold the remaining dominos in the boneyard
  currentDomino: null, // The currently visible domino (face up on the left)
  nextDomino: null, // The currently hidden domino (face down on the right)
  score: 0,
  lives: STARTING_LIVES, // Number of lives the player has remaining
  isResolving: false, // Flag to indicate if a round is currently being resolved (used to prevent multiple guesses at once)
  isGameOver: false, // Flag to indicate if the game has ended (used to prevent further interaction after win/loss)

  /**
   * Fills the boneyard array with all standard dominos.
   * There are 6 X 6 dominos in a standard set.
   * Has no parameters and returns nothing.
   */
  fillBoneyard: function () {
    // TODO: fill the boneyard array with domino objects and reset game state.
        this.boneyard = []; //reset the boneyard here in case of a new game. 
    for (let i = 0; i <= 6; i++) { // Loop through the possible pip counts for the left half of the domino (0 to 6)
      for (let j = i; j <= 6; j++) { // Loop through the possible pip counts for the right half of the domino (starting from i to avoid duplicates like (1,2) and (2,1))
        this.boneyard.push(new Domino(i, j)); // Create a new Domino object with the current left and right pip counts and add it to the boneyard array
      console.log(`Added domino with leftPips: ${i}, rightPips: ${j}`); // Log the added domino for debugging purposes
      console.log(this.boneyard); // Log the current state of the boneyard after adding each domino for debugging purposes
      }
    }
  },

  /**
   * Shuffles the dominoes in the boneyard randomly.
   * Has no parameters and returns nothing.
   */
  shuffleBoneyard: function () {
    // TODO: shuffle the boneyard randomly.
    // looked up shuffle algorithms. I wasnt familiar with math.floor.  
    for (let i = this.boneyard.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1)); // Generate a random index from 0 to i (inclusive) to select a random domino from the unshuffled portion of the boneyard
      [this.boneyard[i], this.boneyard[j]] = [this.boneyard[j], this.boneyard[i]]; // Swap the domino at index i with the domino at index j to shuffle the boneyard
    }

  },

  /**
   * Deals the first two dominos out of the boneyard: one visible, one hidden.
   * Has no parameters and eturns nothing.
   */
  dealStartingDominos: function () {
    // TODO: Choose the two starting dominos, put them in currentDomino and nextDomino.
    this.currentDomino = this.boneyard.pop() || null;
    this.nextDomino = this.boneyard.pop() || null;
  },

  /**
   * Calculates the total sum of pips on a domino.
   * @param {Object} domino - The domino object to sum up.
   * @returns {number} The total number of pips (value of domino).
   */
  getTotalPips: function (domino) {
    // TODO: Add up the total value of the domino
    return domino ? domino.leftPips + domino.rightPips : 0;
  },

  /**
   * Compares the next domino's total pips against the current domino's total pips
   * to determine if the player's guess ("high" or "low") was correct.
   * @param {string} guess - The player's guess, either "high" or "low".
   * @returns {boolean} Whether the guess was correct.
   */
  evaluateGuess: function (guess) {
    const currentTotal = this.getTotalPips(this.currentDomino);
    const nextTotal = this.getTotalPips(this.nextDomino);
    let isCorrect = false;
    // TODO: evaluate the guess and return whether it is correct.
    // this one is pretty straight forward. 
    if (guess === "high") {
      isCorrect = nextTotal > currentTotal;
    } else if (guess === "low") {
      isCorrect = nextTotal < currentTotal;
    }
    return isCorrect;
  },

  /**
   * Shifts the hidden domino into the visible spot, and draws a new hidden domino
   * if there are any remaining in the boneyard.
   * Returns nothing
   */
  advanceRound: function () {
    // TODO: advance to the next round by shifting dominos and drawing a new hidden domino.
    this.currentDomino = this.nextDomino;
    this.nextDomino = this.boneyard.length > 0 ? this.boneyard.pop() : null;
  },
};