package com.chessgame.service;

import com.chessgame.model.Board;
import com.chessgame.model.GameState;
import com.chessgame.model.Move;
import org.springframework.stereotype.Service;

@Service
public class ChessService {

    private GameState gameState;

    public ChessService() {
        // Initialize the game state and board
        this.gameState = new GameState();
    }

    public GameState getGameState() {
        return gameState;
    }

    public GameState makeMove(Move move) {
        // TODO: Implement chess logic to process moves
        boolean validMove = gameState.getBoard().makeMove(move);
        
        if (!validMove) {
            gameState.setStatus("Invalid move");
        } else {
            // Update the game state and switch turns
            gameState.setStatus("Valid move");
            gameState.switchTurn();
        }
        return gameState;
    }
}
