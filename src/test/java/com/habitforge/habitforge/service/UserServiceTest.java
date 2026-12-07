package com.habitforge.habitforge.service;

import com.habitforge.habitforge.entity.User;
import com.habitforge.habitforge.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class UserServiceTest {

    @Mock
    private UserRepository userRepository;

    private PasswordEncoder passwordEncoder;
    private UserService userService;

    @BeforeEach
    void setUp() {
        passwordEncoder = new BCryptPasswordEncoder();
        userService = new UserService(userRepository, passwordEncoder);
    }

    @Test
    void saveUser_HashesPasswordWithBCrypt() {
        User user = new User("Preeti", "preeti@example.com", "myPassword123");
        when(userRepository.existsByEmail("preeti@example.com")).thenReturn(false);
        when(userRepository.save(any(User.class))).thenAnswer(inv -> inv.getArgument(0));

        User saved = userService.saveUser(user);

        assertNotEquals("myPassword123", saved.getPassword());
        assertTrue(saved.getPassword().startsWith("$2"));
        assertTrue(passwordEncoder.matches("myPassword123", saved.getPassword()));
    }

    @Test
    void saveUser_DuplicateEmail_ThrowsException() {
        User user = new User("Preeti", "dup@example.com", "pass");
        when(userRepository.existsByEmail("dup@example.com")).thenReturn(true);

        assertThrows(RuntimeException.class, () -> userService.saveUser(user));
        verify(userRepository, never()).save(any());
    }

    @Test
    void loginUser_UpgradesLegacyPlaintextPasswordToBCrypt() {
        User legacyUser = new User("Preeti", "legacy@example.com", "plain123");
        when(userRepository.findByEmail("legacy@example.com")).thenReturn(legacyUser);
        when(userRepository.save(any(User.class))).thenAnswer(inv -> inv.getArgument(0));

        User result = userService.loginUser("legacy@example.com", "plain123");

        assertNotNull(result);
        assertTrue(result.getPassword().startsWith("$2"));
        verify(userRepository).save(legacyUser);
    }

    @Test
    void updateUserProfile_UpdatesNameAndEmojiAvatar() {
        User user = new User("OldName", "user@example.com", "hash");
        user.setId(1L);
        when(userRepository.findById(1L)).thenReturn(Optional.of(user));
        when(userRepository.save(any(User.class))).thenAnswer(inv -> inv.getArgument(0));

        User updated = userService.updateUserProfile(1L, "Preeti", "🐼", null);

        assertEquals("Preeti", updated.getName());
        assertEquals("🐼", updated.getAvatar());
    }
}
