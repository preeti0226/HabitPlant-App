package com.habitforge.habitforge.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "moods", uniqueConstraints = {
    @UniqueConstraint(columnNames = {"user_id", "log_date"})
})
public class Mood {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler", "password"})
    private User user;

    @Column(name = "log_date", nullable = false)
    private LocalDate logDate;

    @Column(nullable = false)
    private String moodName; // Radiant, Gentle, Peaceful, Tender, Restful

    private int moodScore; // 5 = Radiant (Very Good), 4 = Gentle (Good), 3 = Peaceful (Okay), 2 = Tender (Low), 1 = Restful (Difficult)

    public Mood() {
    }

    public Mood(User user, LocalDate logDate, String moodName, int moodScore) {
        this.user = user;
        this.logDate = logDate;
        this.moodName = moodName;
        this.moodScore = moodScore;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public LocalDate getLogDate() {
        return logDate;
    }

    public void setLogDate(LocalDate logDate) {
        this.logDate = logDate;
    }

    public String getMoodName() {
        return moodName;
    }

    public void setMoodName(String moodName) {
        this.moodName = moodName;
    }

    public int getMoodScore() {
        return moodScore;
    }

    public void setMoodScore(int moodScore) {
        this.moodScore = moodScore;
    }
}
