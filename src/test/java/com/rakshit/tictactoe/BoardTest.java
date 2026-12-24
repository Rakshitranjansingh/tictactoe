package com.rakshit.tictactoe;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Test;

class BoardTest {

    @Test
    void rowWinIsDetected() {
        Board board = new Board();
        board.place(1, Board.Player.X);
        board.place(2, Board.Player.X);
        board.place(3, Board.Player.X);
        assertEquals(Board.Player.X, board.winner());
    }

    @Test
    void diagonalWinIsDetected() {
        Board board = new Board();
        board.place(1, Board.Player.O);
        board.place(5, Board.Player.O);
        board.place(9, Board.Player.O);
        assertEquals(Board.Player.O, board.winner());
    }

    @Test
    void occupiedCellIsRejected() {
        Board board = new Board();
        assertTrue(board.place(5, Board.Player.X));
        assertFalse(board.place(5, Board.Player.O));
    }

    @Test
    void outOfRangeIsRejected() {
        Board board = new Board();
        assertFalse(board.place(0, Board.Player.X));
        assertFalse(board.place(10, Board.Player.X));
    }

    @Test
    void drawIsDetected() {
        Board board = new Board();
        // X O X / X O O / O X X  -> no winner
        board.place(1, Board.Player.X);
        board.place(2, Board.Player.O);
        board.place(3, Board.Player.X);
        board.place(4, Board.Player.X);
        board.place(5, Board.Player.O);
        board.place(6, Board.Player.O);
        board.place(7, Board.Player.O);
        board.place(8, Board.Player.X);
        board.place(9, Board.Player.X);
        assertNull(board.winner());
        assertTrue(board.isDraw());
    }
}
