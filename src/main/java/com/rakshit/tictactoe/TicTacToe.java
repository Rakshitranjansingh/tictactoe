package com.rakshit.tictactoe;

import java.util.Scanner;

/**
 * Console Tic-Tac-Toe for two players.
 *
 * Run:
 *   javac -d out src/main/java/com/rakshit/tictactoe/*.java
 *   java -cp out com.rakshit.tictactoe.TicTacToe
 */
public class TicTacToe {

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        Board board = new Board();
        Board.Player current = Board.Player.X;

        System.out.println("=== Tic-Tac-Toe ===");
        System.out.println("Player X starts. Enter a cell number (1-9).");

        while (true) {
            System.out.println();
            System.out.println(board);
            System.out.print("Player " + current + ", your move: ");

            String input = scanner.nextLine().trim();
            int position;
            try {
                position = Integer.parseInt(input);
            } catch (NumberFormatException e) {
                System.out.println("Please enter a number between 1 and 9.");
                continue;
            }

            if (!board.place(position, current)) {
                System.out.println("That cell is not available. Try another.");
                continue;
            }

            Board.Player winner = board.winner();
            if (winner != null) {
                System.out.println();
                System.out.println(board);
                System.out.println("Player " + winner + " wins. Congratulations!");
                break;
            }
            if (board.isDraw()) {
                System.out.println();
                System.out.println(board);
                System.out.println("It's a draw.");
                break;
            }

            current = (current == Board.Player.X) ? Board.Player.O : Board.Player.X;
        }
        scanner.close();
    }
}
