package com.habitforge.habitforge.repository;

import com.habitforge.habitforge.entity.Mood;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface MoodRepository extends JpaRepository<Mood, Long> {
    Optional<Mood> findByUserIdAndLogDate(Long userId, LocalDate logDate);
    List<Mood> findByUserIdAndLogDateBetweenOrderByLogDateAsc(Long userId, LocalDate startDate, LocalDate endDate);
    List<Mood> findByUserIdOrderByLogDateAsc(Long userId);
}
