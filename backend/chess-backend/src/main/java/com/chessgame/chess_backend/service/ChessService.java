package com.chessgame.chess_backend.service;

import com.chessgame.chess_backend.model.GameState;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.io.*;
import java.util.Arrays;

@Service
public class ChessService {

    private GameState gameState;
    private StockfishService stockfishService;

    // Constructor
    @Autowired
    public ChessService(StockfishService stockfishService, GameState gameState) throws IOException {
        this.gameState = gameState;
        this.stockfishService = stockfishService;
    }

    public void makeMove(String move) throws IOException {

        String currentFen = gameState.getFen();
        String[] parts = currentFen.split(" ");
        String board = parts[0];
        String activeColour = parts[1];
        String castlingRights = parts[2];
        String enPassant = parts[3];
        int halfmoveClock = Integer.parseInt(parts[4]);

        board = updateBoard(board, move);
        String updatedFen = String.join(" ", board, activeColour, castlingRights, enPassant,
                String.valueOf(halfmoveClock));
        updatedFen = switchTurn(updatedFen);

        if(!stockfishService.isValidMove(currentFen, move))
        {
            System.out.println("IM HERE HELLO GUYS");
            updatedFen = currentFen;
        }

        gameState.setFen(updatedFen);
    }

    public String updateBoard(String board, String move) {
        // TODO: Logic to update FEN
        String[] rows = board.split("/");

        if (move == null) {
            throw new IllegalArgumentException("Move cannot be null");
        }

        // Convert squares (e.g., e2 to row/column)
        int startRow = 8 - Character.getNumericValue(move.charAt(1));
        int startCol = move.charAt(0) - 'a';

        int endRow = 8 - Character.getNumericValue(move.charAt(3));
        int endCol = move.charAt(2) - 'a';

        // Convert FEN row into a mutable character array
        char[] startRowArray = expandFENRow(rows[startRow]).toCharArray();
        char[] endRowArray = expandFENRow(rows[endRow]).toCharArray();

        char piece = startRowArray[startCol];
        // If movement is horizontal, we update only one row
        if (startRow == endRow) {
            endRowArray[startCol] = '1';
            endRowArray[endCol] = piece;
        }
        // If the move is not horizontal, we can update both rows
        else {
            startRowArray[startCol] = '1';
            endRowArray[endCol] = piece;
        }

        rows[startRow] = compressFENRow(new String(startRowArray));
        rows[endRow] = compressFENRow(new String(endRowArray));

        return String.join("/", rows);
    }

    // (EX): Expands row from "8" -> "11111111"
    private String expandFENRow(String row) {
        StringBuilder expanded = new StringBuilder();
        for (char c : row.toCharArray()) {
            if (Character.isDigit(c)) {
                int count = Character.getNumericValue(c);
                for (int i = 0; i < count; i++) {
                    expanded.append('1');
                }
            } else {
                expanded.append(c);
            }
        }
        return expanded.toString();
    }

    // (EX): Compresses row from "111p1111" -> "3p4"
    private String compressFENRow(String row) {
        StringBuilder compressed = new StringBuilder();
        int emptyCount = 0;
        for (char c : row.toCharArray()) {
            if (c == '1') {
                emptyCount++;
            } else {
                if (emptyCount > 0) {
                    compressed.append(emptyCount);
                    emptyCount = 0;
                }
                compressed.append(c);
            }
        }
        if (emptyCount > 0) {
            compressed.append(emptyCount);
        }
        return compressed.toString();
    }

    // Switch the current player
    private String switchTurn(String fen) {
        String[] parts = fen.split(" ");

        String activeColor = parts[1];

        // Toggle the active color between "w" (white) and "b" (black)
        if ("w".equals(activeColor)) {
            parts[1] = "b";  // It's black's turn
        } else if ("b".equals(activeColor)) {
            parts[1] = "w";  // It's white's turn
        }

        System.out.println(fen);
        return String.join(" ", parts);
    }
}
