package com.chessgame.chess_backend.controller;

import com.chessgame.chess_backend.model.GameState;
import com.chessgame.chess_backend.model.Move;
import com.chessgame.chess_backend.service.ChessService;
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
        return ResponseEntity.ok(gameState);
    }
}
