package com.habitforge.habitforge.controller;

import com.habitforge.habitforge.entity.Mood;
import com.habitforge.habitforge.service.MoodService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/moods")
@CrossOrigin(origins = "*")
public class MoodController {

    @Autowired
    private MoodService moodService;

    @PostMapping("/user/{userId}")
    public ResponseEntity<?> logMood(@PathVariable Long userId, @RequestBody Map<String, String> body) {
        try {
            String moodName = body.get("moodName");
            String dateStr = body.get("logDate");
            LocalDate date = dateStr != null ? LocalDate.parse(dateStr) : LocalDate.now();

            Mood saved = moodService.recordMood(userId, moodName, date);
            return ResponseEntity.ok(saved);
        } catch (Exception e) {
            Map<String, String> err = new HashMap<>();
            err.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(err);
        }
    }

    @GetMapping("/user/{userId}/recent")
    public ResponseEntity<List<Mood>> getRecentMoods(@PathVariable Long userId, @RequestParam(defaultValue = "7") int days) {
        List<Mood> moods = moodService.getRecentMoods(userId, days);
        return ResponseEntity.ok(moods);
    }
}
