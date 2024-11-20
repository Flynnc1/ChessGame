package com.chessgame.chess_backend.repository;
import com.chessgame.chess_backend.model.Game;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface GameRepository extends JpaRepository<Game, Long> {

    List<Game> findByPlayer_UserId(Long userId); // Find all games for a specific user
}
