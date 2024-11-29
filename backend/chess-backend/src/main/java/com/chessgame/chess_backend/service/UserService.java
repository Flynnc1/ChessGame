package com.chessgame.chess_backend.service;

import com.chessgame.chess_backend.model.User;
import com.chessgame.chess_backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    public User createUser(String username, String password) {
        User user = new User();
        user.setUsername(username);
        user.setPassword(password);
        System.out.println("User Service");
        System.out.println(username);
        System.out.println(password);
        return userRepository.save(user);
    }

    public boolean resetPassword(String username, String newPassword) {
        System.out.println(username);
        System.out.println(newPassword);
        User user = userRepository.findByUsername(username);
        if (user != null) {
            user.setPassword(newPassword);
            userRepository.save(user);
            return true;
        }
        return false;
    }

    public User getUserByUsername(String username) {
        return userRepository.findByUsername(username);
    }

    public User saveUser(User user) {
        return userRepository.save(user);
    }
}
