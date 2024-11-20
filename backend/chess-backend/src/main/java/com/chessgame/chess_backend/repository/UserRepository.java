package com.chessgame.chess_backend.repository;
import com.chessgame.chess_backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    User findByUsername(String username); // Find a user by username
    User findByUserID(Long userID); // Find a user by id

}
