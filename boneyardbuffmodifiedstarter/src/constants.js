// Edited by Joseph Sutton, 4/18/2026 for lab 3 pt1.

// -------------------- Constants --------------------
export const WIN_STREAK = 10;
export const REVEAL_DELAY_MS = 2000;
export const STARTING_LIVES = 5;

// PIP_LAYOUTS maps one half of a domino numerical value (properties 0-6) to the specific
// spots in a 3 x 3 grid where pips (dots) should be placed to represent that number.

// The values in the array represent pip locations in the grid:
//   1 2 3  (top row)
//   4 5 6  (middle row)
//   7 8 9  (bottom row)
export const PIP_LAYOUTS = {
  0: [],
  1: [5],
  2: [3, 7],
  3: [3, 5, 7],
  4: [1, 3, 7, 9],
  5: [1, 3, 5, 7, 9],
  6: [1, 3, 4, 6, 7, 9],
};
