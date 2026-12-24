package com.rakshit.tictactoe;

/**
 * A 3x3 Tic-Tac-Toe board.
 *
 * Cells are numbered 1-9 like a phone keypad:
 *   1 | 2 | 3
 *   4 | 5 | 6
 *   7 | 8 | 9
 */
public class Board {

    public enum Player { X, O }

    private final Player[][] cells = new Player[3][3];
    private int moves = 0;

    /** Place a mark. Returns false if the cell is taken or out of range. */
    public boolean place(int position, Player player) {
        if (position < 1 || position > 9) {
            return false;
        }
        int row = (position - 1) / 3;
        int col = (position - 1) % 3;
        if (cells[row][col] != null) {
            return false;
        }
        cells[row][col] = player;
        moves++;
        return true;
    }

    /** Returns the winning player, or null if nobody has won yet. */
    public Player winner() {
        // Rows and columns
        for (int i = 0; i < 3; i++) {
            if (cells[i][0] != null && cells[i][0] == cells[i][1] && cells[i][1] == cells[i][2]) {
                return cells[i][0];
            }
            if (cells[0][i] != null && cells[0][i] == cells[1][i] && cells[1][i] == cells[2][i]) {
                return cells[0][i];
            }
        }
        // Diagonals
        if (cells[0][0] != null && cells[0][0] == cells[1][1] && cells[1][1] == cells[2][2]) {
            return cells[0][0];
        }
        if (cells[0][2] != null && cells[0][2] == cells[1][1] && cells[1][1] == cells[2][0]) {
            return cells[0][2];
        }
        return null;
    }

    public boolean isFull() {
        return moves == 9;
    }

    public boolean isDraw() {
        return isFull() && winner() == null;
    }

    public Player get(int position) {
        return cells[(position - 1) / 3][(position - 1) % 3];
    }

    @Override
    public String toString() {
        StringBuilder sb = new StringBuilder();
        for (int row = 0; row < 3; row++) {
            for (int col = 0; col < 3; col++) {
                int position = row * 3 + col + 1;
                Player p = cells[row][col];
                sb.append(" ").append(p == null ? String.valueOf(position) : p.name()).append(" ");
                if (col < 2) {
                    sb.append("|");
                }
            }
            sb.append("\n");
            if (row < 2) {
                sb.append("---+---+---\n");
            }
        }
        return sb.toString();
    }
}
