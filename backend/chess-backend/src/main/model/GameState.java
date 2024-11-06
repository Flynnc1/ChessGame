package com.chessgame.model;

public class GameState {
    private Board board;
    private String turn;
    private String status;

    public GameState() {
        this.board = new Board(); // Initialize a new board
        this.turn = "white";      // White starts first
        this.status = "Game started";
    }

    public Board getBoard() {
        return board;
    }

    public String getTurn() {
        return turn;
    }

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
