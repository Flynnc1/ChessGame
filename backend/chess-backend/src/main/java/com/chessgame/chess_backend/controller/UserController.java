package com.chessgame.chess_backend.controller;

import com.chessgame.chess_backend.model.User;
import com.chessgame.chess_backend.service.UserService;
import com.chessgame.chess_backend.model.Game;
import com.chessgame.chess_backend.model.GameState;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/users")
public class UserController {

    @Autowired
    private UserService userService;
    @Autowired
    private GameState gameState;

    public UserController(GameState gameState) {
        this.gameState = gameState;
    }

    @PostMapping("/create")
    public User createUser(@RequestBody Map<String, String> payload) {
        String username = payload.get("username");
        String password = payload.get("password");
        System.out.println(username);
        System.out.println(password);
        return userService.createUser(username, password);
    }

    @GetMapping("/findUser/{username}")
    public ResponseEntity<User> getUser(@PathVariable String username) {
        User user = userService.getUserByUsername(username);
        gameState.setCurrentPlayer(username);
        return ResponseEntity.ok(user);
    }

    @PostMapping("/resetPassword")
    public ResponseEntity<String> resetPassword(@RequestBody Map<String, String> payload) {
        String username = payload.get("username");
        String newPassword = payload.get("newPassword");
        System.out.println(username);
        System.out.println(newPassword);
        boolean success = userService.resetPassword(username, newPassword);
        if (success) {
            return ResponseEntity.ok("Password reset successfully.");
        } else {
            return ResponseEntity.status(400).body("Failed to reset password.");
        }
    }
}
