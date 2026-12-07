package com.habitforge.habitforge.service;

import com.habitforge.habitforge.entity.Mood;
import com.habitforge.habitforge.entity.User;
import com.habitforge.habitforge.repository.MoodRepository;
import com.habitforge.habitforge.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class MoodService {

    @Autowired
    private MoodRepository moodRepository;

    @Autowired
    private UserRepository userRepository;

    public Mood recordMood(Long userId, String moodName, LocalDate date) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + userId));

        int score = switch (moodName) {
            case "Radiant" -> 5;
            case "Gentle" -> 4;
            case "Peaceful" -> 3;
            case "Tender" -> 2;
            default -> 1; // Restful
        };

        Optional<Mood> existing = moodRepository.findByUserIdAndLogDate(userId, date);
        if (existing.isPresent()) {
            Mood mood = existing.get();
            mood.setMoodName(moodName);
            mood.setMoodScore(score);
            return moodRepository.save(mood);
        } else {
            Mood mood = new Mood(user, date, moodName, score);
            return moodRepository.save(mood);
        }
    }

    public List<Mood> getRecentMoods(Long userId, int days) {
        LocalDate end = LocalDate.now();
        LocalDate start = end.minusDays(days - 1);
        return moodRepository.findByUserIdAndLogDateBetweenOrderByLogDateAsc(userId, start, end);
    }
}
