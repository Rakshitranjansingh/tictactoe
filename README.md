# TicTicTic — Game Gallery

Live: https://rakshitranjansingh.github.io/tictactoe/

Games: Tic-Tac-Toe, Snake, Jump Quest (5-level platformer), and Sling Puck (online 2-player on 2 devices).

A clean, console-based Tic-Tac-Toe game for two players, written in Java.

The game logic (`Board`) is kept separate from the console UI (`TicTacToe`),
so the rules are easy to unit test.

## Play in the browser

`index.html` is a one-page web UI (2 players, or vs an unbeatable
minimax computer, with score tracking). Publish it with GitHub Pages:
**Settings → Pages → Deploy from branch → `main` / root**, then open
https://rakshitranjansingh.github.io/tictactoe/

## How to play

Cells are numbered 1-9:

```
 1 | 2 | 3
---+---+---
 4 | 5 | 6
---+---+---
 7 | 8 | 9
```

Player X starts. On your turn, enter the number of an empty cell.
The first player to get three marks in a row, column, or diagonal wins.

## Run

```bash
javac -d out src/main/java/com/rakshit/tictactoe/*.java
java -cp out com.rakshit.tictactoe.TicTacToe
```

Requires Java 8 or later. No external dependencies.

## Tests

Unit tests for the board logic (win detection, draw, invalid moves)
are in `src/test/java/com/rakshit/tictactoe/BoardTest.java` (JUnit 5).

## Project structure

```
src/
  main/java/com/rakshit/tictactoe/
    Board.java       # game rules: place, winner, draw
    TicTacToe.java   # console game loop
  test/java/com/rakshit/tictactoe/
    BoardTest.java   # JUnit 5 tests
```
