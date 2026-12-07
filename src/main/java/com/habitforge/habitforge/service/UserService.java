package com.habitforge.habitforge.service;

import com.habitforge.habitforge.entity.User;
import com.habitforge.habitforge.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public User saveUser(User user) {
        if (userRepository.existsByEmail(user.getEmail())) {
            throw new RuntimeException("Email address already registered!");
        }
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        return userRepository.save(user);
    }

    public User loginUser(String email, String rawPassword) {
        User user = userRepository.findByEmail(email);
        if (user == null || rawPassword == null) {
            return null;
        }

        String storedPassword = user.getPassword();
        if (storedPassword == null) {
            return null;
        }

        if (storedPassword.startsWith("$2a$") || storedPassword.startsWith("$2b$") || storedPassword.startsWith("$2y$")) {
            return passwordEncoder.matches(rawPassword, storedPassword) ? user : null;
        }

        // Transparently upgrade legacy plain-text passwords from earlier local H2 sessions
        if (storedPassword.equals(rawPassword)) {
            user.setPassword(passwordEncoder.encode(rawPassword));
            return userRepository.save(user);
        }

        return null;
    }

    public User getUserById(Long id) {
        return userRepository.findById(id).orElse(null);
    }

    public User updateUserProfile(Long id, String name, String avatar, String bio) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + id));

        if (name != null && !name.trim().isEmpty()) {
            user.setName(name.trim());
        }
        if (avatar != null && !avatar.trim().isEmpty()) {
            user.setAvatar(avatar.trim());
        }
        if (bio != null && !bio.trim().isEmpty()) {
            user.setBio(bio.trim());
        }
        return userRepository.save(user);
    }

    public User updateUser(Long id, User updatedData) {
        return updateUserProfile(id, updatedData.getName(), updatedData.getAvatar(), updatedData.getBio());
    }
}
