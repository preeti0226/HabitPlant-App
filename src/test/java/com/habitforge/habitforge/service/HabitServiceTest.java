package com.habitforge.habitforge.service;

import com.habitforge.habitforge.entity.Habit;
import com.habitforge.habitforge.entity.HabitLog;
import com.habitforge.habitforge.entity.User;
import com.habitforge.habitforge.repository.HabitLogRepository;
import com.habitforge.habitforge.repository.HabitRepository;
import com.habitforge.habitforge.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDate;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class HabitServiceTest {

    @Mock
    private HabitRepository habitRepository;

    @Mock
    private HabitLogRepository habitLogRepository;

    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private HabitService habitService;

    @Test
    void createHabit_AssignsUserAndDefaultStartDate() {
        User user = new User("Preeti", "p@example.com", "pass");
        user.setId(1L);
        Habit habit = new Habit("🌱 Drink Water", "2L daily", "Health", "HIGH", null);
        habit.setStartDate(null);

        when(userRepository.findById(1L)).thenReturn(Optional.of(user));
        when(habitRepository.save(any(Habit.class))).thenAnswer(inv -> inv.getArgument(0));

        Habit created = habitService.createHabit(1L, habit);

        assertEquals(user, created.getUser());
        assertEquals(LocalDate.now(), created.getStartDate());
    }

    @Test
    void toggleDateCheckIn_FutureDate_ThrowsIllegalArgumentException() {
        LocalDate tomorrow = LocalDate.now().plusDays(1);

        assertThrows(IllegalArgumentException.class,
                () -> habitService.toggleDateCheckIn(10L, tomorrow));
    }

    @Test
    void toggleDateCheckIn_Today_TogglesExistingLog() {
        LocalDate today = LocalDate.now();
        Habit habit = new Habit();
        habit.setId(10L);
        HabitLog existing = new HabitLog(habit, today, true);

        when(habitRepository.findById(10L)).thenReturn(Optional.of(habit));
        when(habitLogRepository.findByHabitIdAndLogDate(10L, today)).thenReturn(Optional.of(existing));
        when(habitLogRepository.save(any(HabitLog.class))).thenAnswer(inv -> inv.getArgument(0));

        HabitLog toggled = habitService.toggleDateCheckIn(10L, today);

        assertFalse(toggled.getCompleted());
    }

    @Test
    void deleteHabit_RemovesLogsThenHabit() {
        habitService.deleteHabit(5L);

        verify(habitLogRepository).deleteByHabitId(5L);
        verify(habitRepository).deleteById(5L);
    }
}
