package com.chessgame.chess_backend.controller;

import java.io.IOException;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.chessgame.chess_backend.model.GameState;
import com.chessgame.chess_backend.model.Move;
import com.chessgame.chess_backend.model.User;
import com.chessgame.chess_backend.service.ChessService;
import com.chessgame.chess_backend.service.StockfishService;
import com.chessgame.chess_backend.service.UserService;

@RestController
@RequestMapping("/api/chess")
public class ChessController {

    @Autowired
    private ChessService chessService;
    @Autowired
    private GameState gameState;
    @Autowired
    private StockfishService stockfishService;
    @Autowired
    private UserService userService;

    // Constructor for logging initialization
    public ChessController(StockfishService stockfishService, GameState gameState) {
        System.out.println("ChessController initialized!");
        this.stockfishService = stockfishService;
        this.gameState = gameState;
    }

    @GetMapping("/test")
    public ResponseEntity<String> testEndpoint() {
        return ResponseEntity.ok("Test endpoint works!");
    }

    // Endpoint to start the game
    @PostMapping("/start")
    public ResponseEntity<GameState> startGame() {
        gameState.setStatus("In Progress");
        return ResponseEntity.ok(gameState);
    }

    // Endpoint to start the game
    @PostMapping("/restart")
    public ResponseEntity<GameState> restartGame() throws IOException {
        gameState.reset();
        stockfishService.close();
        stockfishService.openStockfish();
        return ResponseEntity.ok(gameState);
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

        chessService.makeMove(moveToMake);
        String[] parts = gameState.getFen().split(" ");
        System.out.println("FEN: " + gameState.getFen());

        if (stockfishService.checkmateCheck()) {
            System.out.println("WHITE WON");
            gameState.setStatus("Checkmate");
            User player = userService.getUserByUsername(gameState.getCurrentPlayer());
            player.incrementWins();
            userService.saveUser(player);
        }

        if (parts[1].equals("b") && !gameState.getCheckmate()) {
            gameState.setTurn("Black");
        } else if (parts[1].equals("w") && !gameState.getCheckmate()) {
            gameState.setTurn("White");
        }

        return ResponseEntity.ok(gameState);
    }

    // Endpoint to make a move
    @PostMapping("/ai_move")
    public ResponseEntity<GameState> enemyMove() throws IOException {
        String[] parts = gameState.getFen().split(" ");

        if (parts[1].equals("b")) {
            String bestMove = stockfishService.enemyMove(gameState.getFen());

            chessService.makeMove(bestMove);
            System.out.println("FEN Enemy: " + gameState.getFen());

            if (stockfishService.checkmateCheck()) {
                System.out.println("BLACK WON");
                gameState.setStatus("Checkmate");
                // Increment loss count for player
                User player = userService.getUserByUsername(gameState.getCurrentPlayer());
                player.incrementLosses();
                userService.saveUser(player);
                System.out.println("Updated Losses: " + player.getLosses());
            } else {
                gameState.setTurn("White");
            }
        }
        return ResponseEntity.ok(gameState);
    }
}
