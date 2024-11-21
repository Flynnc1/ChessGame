package com.chessgame.chess_backend.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.chessgame.chess_backend.model.User;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    User findByUsername(String username); // Find a user by username
    User findByUserId(Long userId); // Find a user by id

}
