package com.habitforge.habitforge.controller;

import com.habitforge.habitforge.entity.Habit;
import com.habitforge.habitforge.entity.HabitLog;
import com.habitforge.habitforge.service.HabitService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/habits")
@CrossOrigin(origins = "*")
public class HabitController {

    @Autowired
    private HabitService habitService;

    @PostMapping("/user/{userId}")
    public ResponseEntity<?> createHabit(@PathVariable Long userId, @RequestBody Habit habit) {
        try {
            Habit createdHabit = habitService.createHabit(userId, habit);
            return ResponseEntity.ok(createdHabit);
        } catch (Exception e) {
            Map<String, String> err = new HashMap<>();
            err.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(err);
        }
    }

    @PutMapping("/{habitId}")
    public ResponseEntity<?> updateHabit(@PathVariable Long habitId, @RequestBody Habit habit) {
        try {
            Habit updatedHabit = habitService.updateHabit(habitId, habit);
            return ResponseEntity.ok(updatedHabit);
        } catch (Exception e) {
            Map<String, String> err = new HashMap<>();
            err.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(err);
        }
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Habit>> getHabitsByUserId(@PathVariable Long userId) {
        List<Habit> habits = habitService.getHabitsByUserId(userId);
        return ResponseEntity.ok(habits);
    }

    @GetMapping("/{habitId}/logs")
    public ResponseEntity<List<HabitLog>> getHabitLogs(@PathVariable Long habitId) {
        List<HabitLog> logs = habitService.getHabitLogs(habitId);
        return ResponseEntity.ok(logs);
    }

    @PostMapping("/{habitId}/checkin/today")
    public ResponseEntity<?> checkInToday(@PathVariable Long habitId) {
        try {
            HabitLog log = habitService.toggleDateCheckIn(habitId, LocalDate.now());
            return ResponseEntity.ok(log);
        } catch (Exception e) {
            Map<String, String> err = new HashMap<>();
            err.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(err);
        }
    }

    @PostMapping("/{habitId}/checkin/date/{targetDate}")
    public ResponseEntity<?> checkInTargetDate(
            @PathVariable Long habitId,
            @PathVariable @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate targetDate) {
        try {
            HabitLog log = habitService.toggleDateCheckIn(habitId, targetDate);
            return ResponseEntity.ok(log);
        } catch (Exception e) {
            Map<String, String> err = new HashMap<>();
            err.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(err);
        }
    }

    @DeleteMapping("/{habitId}")
    public ResponseEntity<?> deleteHabit(@PathVariable Long habitId) {
        habitService.deleteHabit(habitId);
        return ResponseEntity.ok().build();
    }
}
