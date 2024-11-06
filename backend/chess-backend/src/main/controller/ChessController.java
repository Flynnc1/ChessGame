package com.chessgame.controller;

import com.chessgame.model.GameState;
import com.chessgame.model.Move;
import com.chessgame.service.ChessService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/chess")
public class ChessController {

    @Autowired
    private ChessService chessService;

    // Endpoint to get the current game state
    @GetMapping("/status")
    public ResponseEntity<GameState> getStatus() {
        GameState gameState = chessService.getGameState();
        return ResponseEntity.ok(gameState);
    }

    // Endpoint to make a move
    @PostMapping("/move")
    public ResponseEntity<GameState> makeMove(@RequestBody Move move) {
        GameState gameState = chessService.makeMove(move);
        return ResponseEntity.ok(gameState);
    }
}
