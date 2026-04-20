/*  Overview
    BoneYard Bluff uses a shuffled boneyard of standard double-six dominos.
    One domino is face up on the left, and one is face down on the right.
    The player guesses whether the hidden domino total is higher or lower than
    the visible domino total. The right domino is revealed for 2 seconds.
    If the guess is correct, score increases, the revealed domino becomes the
    new left domino, and a fresh hidden domino is drawn. Reach a score of 10 to win.

    Written by Brian Bird, 3/29/2026, using GitHub Copilot
    Edited by Joseph Sutton, 4/1/2026 - 4/4/2026 for lab 1. 
    Edited by Joseph Sutton 4/11/2026 for lab 2.
    Edited by Joseph Sutton 4/18/2026 for lab 3 pt1.
*/
import {Ui} from "./ui.js";
import { WIN_STREAK, REVEAL_DELAY_MS, STARTING_LIVES, PIP_LAYOUTS } from "./constants.js";
import {gameLogic, Domino} from "./corelogic.js";
// -------------------- Main Flow --------------------
/**
 * Initializes the game by setting up UI elements and event listeners,
 * and starts the first game.
 */

// converted to an arrow function.
const init = () => {
  ui.cacheDominoElements(); 
  ui.bindGuessButtons(handleGuess);
  ui.bindResetButton(resetGame);

  resetGame();
}

/**
 * Resets the game state, dealing a new starting hand and resetting score and lives.
 * Calls UI methods to reflect the new starting state.
 */

// converted to an arrow function.
const resetGame = () => {
  gameLogic.fillBoneyard();
  gameLogic.shuffleBoneyard();
  gameLogic.dealStartingDominos();
  gameLogic.lives = STARTING_LIVES;
  gameLogic.score = 0;
  gameLogic.isGameOver = false;
  gameLogic.isResolving = false;

  ui.showLeftDomino(gameLogic.currentDomino);
  ui.showRightDominoBack();
  ui.updateStatus(gameLogic.score, gameLogic.lives, gameLogic.boneyard.length);
  ui.enableGuessButtons();
}

/**
 * Handles the player clicking "higher" or "lower".
 * Determines if the round can proceed, evaluates the player's guess,
 * reveals the hidden domino, and sets a timeout to complete the round.
 */
function handleGuess() {
  if (
    gameLogic.isResolving ||
    gameLogic.isGameOver ||
    gameLogic.nextDomino === null
  ) {
    return;
  }

  const guess = this.dataset.guess;
  gameLogic.isResolving = true;
  ui.disableGuessButtons();

  const isCorrect = gameLogic.evaluateGuess(guess);
  ui.showRightDominoFace(gameLogic.nextDomino);

  setTimeout(function () {
    completeRound(isCorrect);
  }, REVEAL_DELAY_MS);
}

/**
 * Completes the current round by applying the evaluated guess result.
 * Updates the score or lives accordingly, checks for win/loss conditions,
 * and resets the board to prepare for the next guess.
 * @param {boolean} isCorrect - The result of the guess.
 */
function completeRound(isCorrect) {
  if (isCorrect) {
    gameLogic.score++;
    gameLogic.advanceRound();

    if (gameLogic.score >= WIN_STREAK) {
      gameLogic.isGameOver = true;
      ui.showLeftDomino(gameLogic.currentDomino);
      ui.showRightDominoBack();
      ui.updateStatus(
        gameLogic.score,
        gameLogic.lives,
        gameLogic.boneyard.length,
        "You win! Streak of 10.",
      );
      return;
    }

    if (gameLogic.nextDomino === null) {
      gameLogic.isGameOver = true;
      ui.showLeftDomino(gameLogic.currentDomino);
      ui.showRightDominoBack();
      ui.updateStatus(
        gameLogic.score,
        gameLogic.lives,
        gameLogic.boneyard.length,
        "No more dominos.",
      );
      return;
    }

    ui.showLeftDomino(gameLogic.currentDomino);
    ui.showRightDominoBack();
    ui.updateStatus(
      gameLogic.score,
      gameLogic.lives,
      gameLogic.boneyard.length,
      "Correct! Keep the streak going.",
    );
  } else {
    gameLogic.lives--;
    gameLogic.advanceRound();

    if (gameLogic.lives <= 0) {
      gameLogic.isGameOver = true;
      ui.showLeftDomino(gameLogic.currentDomino);
      ui.showRightDominoBack();
      ui.updateStatus(
        gameLogic.score,
        gameLogic.lives,
        gameLogic.boneyard.length,
        "No lives left. Game over.",
      );
      return;
    }

    if (gameLogic.nextDomino === null) {
      gameLogic.isGameOver = true;
      ui.showLeftDomino(gameLogic.currentDomino);
      ui.showRightDominoBack();
      ui.updateStatus(
        gameLogic.score,
        gameLogic.lives,
        gameLogic.boneyard.length,
        "No more dominos.",
      );
      return;
    }

    ui.showLeftDomino(gameLogic.currentDomino);
    ui.showRightDominoBack();
    ui.updateStatus(
      gameLogic.score,
      gameLogic.lives,
      gameLogic.boneyard.length,
      "Wrong guess. You lost a life.",
    );
  }

  gameLogic.isResolving = false;
  ui.enableGuessButtons();
}

window.onload = init;

// -------------------- UI Instance --------------------
const ui = new Ui();
