package com.chessgame.chess_backend.controller;

import com.chessgame.chess_backend.model.GameState;
import com.chessgame.chess_backend.model.Move;
import com.chessgame.chess_backend.service.ChessService;
import com.chessgame.chess_backend.service.StockfishService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;

@RestController
@RequestMapping("/api/chess")
public class ChessController {

    @Autowired
    private ChessService chessService;
    private GameState gameState;
    @Autowired
    private StockfishService stockfishService;

    // Constructor for logging initialization
    public ChessController() {
        System.out.println("ChessController initialized!");
        this.gameState = new GameState();
    }

    @GetMapping("/test")
    public ResponseEntity<String> testEndpoint() {
        return ResponseEntity.ok("Test endpoint works!");
    }

    // Endpoint to get the current game state
    @GetMapping("/status")
    public ResponseEntity<GameState> getStatus() {
        return ResponseEntity.ok(gameState);
    }

    // Endpoint to make a move
    @PostMapping("/move")
    public ResponseEntity<GameState> makeMove(@RequestBody Move move) throws IOException {
        String moveToMake = move.getSource() + move.getTarget();
        System.out.println("Received move: " + moveToMake);

        String currentMove = chessService.makeMove(moveToMake, gameState.getFen());
        gameState.setFen(currentMove);
        gameState.setCurrentPlayer("Black");
        return ResponseEntity.ok(gameState);
    }

    // Endpoint to make a move
    @PostMapping("/ai_move")
    public ResponseEntity<GameState> enemyMove() throws IOException {
        String bestMove = stockfishService.enemyMove(gameState.getFen());
        System.out.println("Received move: " + bestMove);

        String currentMove = chessService.makeMove(bestMove, gameState.getFen());
        gameState.setFen(currentMove);
        gameState.setCurrentPlayer("White");
        return ResponseEntity.ok(gameState);
    }
}
