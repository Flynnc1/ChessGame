package com.chessgame.chess_backend.controller;

import com.chessgame.chess_backend.model.GameState;
import com.chessgame.chess_backend.model.Move;
import com.jayway.jsonpath.JsonPath;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.BeforeEach;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.mockito.Mockito;
import org.springframework.boot.test.mock.mockito.MockBean;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.offset;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
public class ChessControllerTests extends BaseTestController {
    Logger logger = LoggerFactory.getLogger(ChessControllerTests.class);

    @Autowired
    private GameState gameState;

    @Test
    public void basicMoveWithInitialFen() {
        //Given
        gameState.reset();
        gameState.setTurn("White");
        gameState.setStatus("In Progress");

        Move move = new Move();
        move.setSource("e2");
        move.setTarget("e4");

        ResponseEntity<GameState> response = restTemplate.postForEntity(
                "http://localhost:" + port + "/api/chess/move", move, GameState.class);

        assertThat(response.getStatusCode()).isEqualTo(HttpStatus.OK);
        gameState = response.getBody();
        assertThat(gameState).isNotNull();
        assertThat(gameState.getFen()).contains("rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0");
        assertThat(gameState.getStatus()).contains("In Progress");
        assertThat(gameState.getTurn()).contains("Black");
    }

    @Test
    public void basicMoveWithGameInProgress() {

        gameState.reset();
        gameState.setFen("r1bqkb1r/2p1p2p/p4ppn/1p1p4/1P1n1PP1/N3P2N/P1PP2BP/R1BQK2R w KQkq - 0");
        gameState.setTurn("White");
        gameState.setStatus("In Progress");

        Move move = new Move();
        move.setSource("g2");
        move.setTarget("d5");

        ResponseEntity<GameState> response = restTemplate.postForEntity(
                "http://localhost:" + port + "/api/chess/move", move, GameState.class);

        gameState = response.getBody();
        assertThat(response.getStatusCode()).isEqualTo(HttpStatus.OK);
        assertThat(gameState).isNotNull();
        assertThat(gameState.getFen()).contains("r1bqkb1r/2p1p2p/p4ppn/1p1B4/1P1n1PP1/N3P2N/P1PP3P/R1BQK2R b KQkq - 0");
        assertThat(gameState.getStatus()).contains("In Progress");
        assertThat(gameState.getTurn()).contains("Black");
    }

    @Test
    public void IllegalMoveCheck() {

        gameState.reset();
        gameState.setFen("r1bqkbnr/ppppp1pp/n7/5p2/8/3PP3/PPP2PPP/RNBQKBNR w KQkq - 0");
        gameState.setTurn("White");
        gameState.setStatus("In Progress");

        Move move = new Move();
        move.setSource("f1");
        move.setTarget("e5");

        ResponseEntity<GameState> response = restTemplate.postForEntity(
                "http://localhost:" + port + "/api/chess/move", move, GameState.class);

        gameState = response.getBody();
        assertThat(response.getStatusCode()).isEqualTo(HttpStatus.OK);
        assertThat(gameState).isNotNull();
        assertThat(gameState.getFen()).contains("r1bqkbnr/ppppp1pp/n7/5p2/8/3PP3/PPP2PPP/RNBQKBNR w KQkq - 0");
        assertThat(gameState.getStatus()).contains("In Progress");
        assertThat(gameState.getTurn()).contains("White");
    }

    @Test
    public void enemyMoveAndCheckmate() {

        gameState.reset();
        gameState.setFen("rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq - 0");
        gameState.setTurn("Black");
        gameState.setStatus("In Progress");

        ResponseEntity<GameState> response = restTemplate.postForEntity(
                "http://localhost:" + port + "/api/chess/ai_move", null, GameState.class);

        gameState = response.getBody();
        assertThat(response.getStatusCode()).isEqualTo(HttpStatus.OK);
        assertThat(gameState).isNotNull();
        assertThat(gameState.getFen()).contains("rnb1kbnr/pppp1ppp/8/4p3/6Pq/5P2/PPPPP2P/RNBQKBNR w KQkq - 0");
        assertThat(gameState.getStatus()).contains("Checkmate");
        assertThat(gameState.getTurn()).contains("Black");
    }

    @Test
    public void restartCheck() {

        gameState.setFen("rnb1kb1r/p1pp1p1p/6pn/1p2p3/3P2Pq/1PP2P1N/P3P2P/RNBQKB1R b KQkq - 0");
        gameState.setTurn("Black");
        gameState.setStatus("In Progress");

        ResponseEntity<GameState> response = restTemplate.postForEntity(
                "http://localhost:" + port + "/api/chess/restart", null, GameState.class);

        gameState = response.getBody();
        assertThat(response.getStatusCode()).isEqualTo(HttpStatus.OK);
        assertThat(gameState).isNotNull();
        assertThat(gameState.getFen()).contains("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1");
        assertThat(gameState.getStatus()).contains("Not Started");
        assertThat(gameState.getTurn()).contains("White");
    }

    @Test
    public void startCheck() {

        gameState.setFen("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1");
        gameState.setTurn("White");
        gameState.setStatus("Not Started");

        ResponseEntity<GameState> response = restTemplate.postForEntity(
                "http://localhost:" + port + "/api/chess/start", null, GameState.class);

        gameState = response.getBody();
        assertThat(response.getStatusCode()).isEqualTo(HttpStatus.OK);
        assertThat(gameState).isNotNull();
        assertThat(gameState.getFen()).contains("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1");
        assertThat(gameState.getStatus()).contains("In Progress");
        assertThat(gameState.getTurn()).contains("White");
    }

}
