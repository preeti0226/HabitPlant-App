package com.habitforge.habitforge.service;

import com.habitforge.habitforge.entity.Habit;
import com.habitforge.habitforge.entity.HabitLog;
import com.habitforge.habitforge.entity.User;
import com.habitforge.habitforge.repository.HabitLogRepository;
import com.habitforge.habitforge.repository.HabitRepository;
import com.habitforge.habitforge.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.*;

@Service
public class HabitService {

    @Autowired
    private HabitRepository habitRepository;

    @Autowired
    private HabitLogRepository habitLogRepository;

    @Autowired
    private UserRepository userRepository;

    public Habit createHabit(Long userId, Habit habit) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + userId));
        habit.setUser(user);
        if (habit.getStartDate() == null) {
            habit.setStartDate(LocalDate.now());
        }
        return habitRepository.save(habit);
    }

    public Habit updateHabit(Long habitId, Habit updatedHabit) {
        Habit existing = habitRepository.findById(habitId)
                .orElseThrow(() -> new RuntimeException("Habit not found with id: " + habitId));
        existing.setTitle(updatedHabit.getTitle());
        existing.setDescription(updatedHabit.getDescription());
        existing.setCategory(updatedHabit.getCategory());
        existing.setPriority(updatedHabit.getPriority());
        return habitRepository.save(existing);
    }

    public List<Habit> getHabitsByUserId(Long userId) {
        return habitRepository.findByUserId(userId);
    }

    public Habit getHabitById(Long id) {
        return habitRepository.findById(id).orElse(null);
    }

    public List<HabitLog> getHabitLogs(Long habitId) {
        return habitLogRepository.findByHabitId(habitId);
    }

    @Transactional
    public HabitLog toggleDateCheckIn(Long habitId, LocalDate targetDate) {
        LocalDate today = LocalDate.now();

        // Enforce Rule: Only today's date can be checked in!
        if (targetDate.isAfter(today)) {
            throw new IllegalArgumentException("You can only complete today's habit.");
        }

        Habit habit = habitRepository.findById(habitId)
                .orElseThrow(() -> new RuntimeException("Habit not found with id: " + habitId));

        Optional<HabitLog> existingLog = habitLogRepository.findByHabitIdAndLogDate(habitId, targetDate);

        if (existingLog.isPresent()) {
            HabitLog log = existingLog.get();
            log.setCompleted(!log.getCompleted());
            return habitLogRepository.save(log);
        } else {
            HabitLog newLog = new HabitLog(habit, targetDate, true);
            return habitLogRepository.save(newLog);
        }
    }

    @Transactional
    public void deleteHabit(Long habitId) {
        habitLogRepository.deleteByHabitId(habitId);
        habitRepository.deleteById(habitId);
    }
}
