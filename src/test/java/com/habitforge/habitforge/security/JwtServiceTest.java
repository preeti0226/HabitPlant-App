package com.habitforge.habitforge.security;

import com.habitforge.habitforge.entity.User;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class JwtServiceTest {

    private JwtService jwtService;

    @BeforeEach
    void setUp() {
        jwtService = new JwtService("TestSecretKeyForHabitPlantJwtSigning2026HabitPlant!", 3600000L);
    }

    @Test
    void generateAndValidateToken_Success() {
        User user = new User("Preeti", "preeti@example.com", "secret123");
        user.setId(42L);

        String token = jwtService.generateToken(user);

        assertNotNull(token);
        assertTrue(jwtService.isTokenValid(token));
        assertEquals("preeti@example.com", jwtService.extractEmail(token));
        assertEquals(42L, jwtService.extractUserId(token));
    }

    @Test
    void invalidToken_ReturnsFalse() {
        assertFalse(jwtService.isTokenValid("invalid.jwt.token"));
    }
}
