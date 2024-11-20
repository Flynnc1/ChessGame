package com.chessgame.chess_backend.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
public class Game {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long gameId;

    @ManyToOne
    @JoinColumn(name = "player_id", nullable = false)
    private User player;

    @Enumerated(EnumType.STRING)
    private GameResult result;  // WIN, LOSS, or DRAW

    private LocalDateTime gameDate = LocalDateTime.now();

    public enum GameResult {
        WIN, LOSS, DRAW
    }

    //Constructors
    public Game() {}

    // Parameterized constructor
    public Game(User player, GameResult result, LocalDateTime gameDate) {
        this.player = player;
        this.result = result;
        this.gameDate = gameDate;
    }

    // Getters and Setters
    public Long getGameId() {
        return gameId;
    }

    public void setGameId(Long gameId) {
        this.gameId = gameId;
    }

    public User getPlayer() {
        return player;
    }

    public void setPlayer(User player) {
        this.player = player;
    }

    public GameResult getResult() {
        return result;
    }

    public void setResult(GameResult result) {
        this.result = result;
    }

    public LocalDateTime getGameDate() {
        return gameDate;
    }

    public void setGameDate(LocalDateTime gameDate) {
        this.gameDate = gameDate;
    }
}
