package com.chessgame.chess_backend.model;

import java.util.ArrayList;
import java.util.List;

public class Board {
    private String[][] board; // Represent the board as a 2D array or FEN string if using a library

    public Board() {
        // Initialize a default starting board or FEN string
    }

    public boolean makeMove(Move move) {
        // TODO: Implement move validation and update the board
        // This is a placeholder that always returns true
        return true;
    }
}
