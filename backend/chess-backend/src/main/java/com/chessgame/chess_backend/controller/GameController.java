package com.chessgame.chess_backend.controller;

import com.chessgame.chess_backend.model.Game;
import com.chessgame.chess_backend.model.User;
import com.chessgame.chess_backend.service.GameService;
import com.chessgame.chess_backend.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/games")
public class GameController {

    @Autowired
    private GameService gameService;

    @Autowired
    private UserService userService;

    @PostMapping("/record")
    public Game recordGame(@RequestParam String username, @RequestParam String result) {
        User player = userService.getUserByUsername(username);
        Game.GameResult gameResult = Game.GameResult.valueOf(result.toUpperCase());
        return gameService.recordGameResult(player, gameResult);
    }

    @GetMapping("/user/{userId}")
    public List<Game> getUserGames(@PathVariable Long userId) {
        return gameService.getGamesByUserId(userId);
    }
}
