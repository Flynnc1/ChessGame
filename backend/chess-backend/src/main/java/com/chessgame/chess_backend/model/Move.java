package com.chessgame.chess_backend.model;

public class Move {
    private String source; // e.g., "e2"
    private String target; // e.g., "e4"

    public String getSource() {
        return source;
    }

    public void setSource(String source) {
        this.source = source;
    }

    public String getTarget() {
        return target;
    }

    public void setTarget(String target) {
        this.target = target;
    }
}
