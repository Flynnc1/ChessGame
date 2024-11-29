package com.chessgame.chess_backend.model;

import org.springframework.stereotype.Component;

@Component
public class GameState {
    private Board board;
    private String turn;
    private String status;
    private String fen;
    private String currentPlayer;
    private boolean checkmate;

    public GameState() {
        this.fen = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
        this.turn = "White";      // White starts first
        this.status = "Not Started";
        this.checkmate = false;
    }

    public void reset() {
        this.fen = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
        this.turn = "White";      // White starts first
        this.status = "Not Started";
        this.checkmate = false;
    }

    // Getters and Setters
    public String getFen() {
        return fen;
    }

    public void setFen(String fen) {this.fen = fen;}

    public Boolean getCheckmate() {return checkmate;}

    public void setCheckmate(Boolean checkmate) {this.checkmate = checkmate;}

    public String getCurrentPlayer() {return currentPlayer;}

    public void setCurrentPlayer(String currentPlayer) {
        this.currentPlayer = currentPlayer;
    }

    public Board getBoard() {return board;}

    public String getTurn() {
        return turn;
    }

    public void setTurn(String turn) {this.turn = turn;}

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public void switchTurn() {
        this.turn = this.turn.equals("white") ? "black" : "white";
    }
    
}
