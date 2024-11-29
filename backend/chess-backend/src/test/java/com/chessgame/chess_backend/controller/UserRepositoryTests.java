package com.chessgame.chess_backend.controller;
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.BeforeEach;
import com.chessgame.chess_backend.model.User;
import com.chessgame.chess_backend.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import java.util.Optional;

class UserRepositoryTests {
    private UserRepository userRepository;

    @BeforeEach
    void setUp() {
        userRepository = Mockito.mock(UserRepository.class);
    }

    @Test
    void testSaveUser() {
        User user = new User("testUser", "password", 0, 0, 0);
        Mockito.when(userRepository.save(user)).thenReturn(user);
        assertEquals(user, userRepository.save(user));
    }

    @Test
    void testFindUser() {
        User user = new User("testUser", "password", 0, 0, 0);
        Mockito.when(userRepository.findById(1L)).thenReturn(Optional.of(user));
        assertEquals(user, userRepository.findById(1L).orElse(null));
    }

    @Test
    void testDeleteUser() {
        User user = new User("testUser", "password", 0, 0, 0);
        userRepository.delete(user);
        Mockito.verify(userRepository).delete(user);
    }

    @Test
    void testUpdateUser() {
        User user = new User("testUser", "password", 0, 0, 0);
        user.setPassword("newPassword");
        Mockito.when(userRepository.save(user)).thenReturn(user);
        assertEquals(user, userRepository.save(user));
    }

    @Test
    void testUserNotFound() {
        Mockito.when(userRepository.findById(2L)).thenReturn(Optional.empty());
        assertNull(userRepository.findById(2L).orElse(null));
    }
}