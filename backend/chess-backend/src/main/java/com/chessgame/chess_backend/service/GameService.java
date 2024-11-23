package com.chessgame.chess_backend.service;

import com.chessgame.chess_backend.model.Game;
import com.chessgame.chess_backend.model.User;
import com.chessgame.chess_backend.repository.GameRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class GameService {

    @Autowired
    private GameRepository gameRepository;

    public Game recordGameResult(User player, Game.GameResult result) {
        Game game = new Game();
        game.setPlayer(player);
        game.setResult(result);
        return gameRepository.save(game);
    }

    public List<Game> getGamesByUserId(Long userId) {
        return gameRepository.findByPlayer_UserId(userId);
    }
}
