package com.example.OnlineTest.service;

import com.example.OnlineTest.model.Score;
import com.example.OnlineTest.model.WebRegister;
import com.example.OnlineTest.repository.ScoreRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ScoreService {

    private final ScoreRepo scoreRepo;

    public ScoreService(ScoreRepo scoreRepo) {
        this.scoreRepo = scoreRepo;
    }

    public Score addScore(Score score) {
        return scoreRepo.save(score);
    }

    public List<Score> getScoresByStudent(WebRegister student) {
        return scoreRepo.findByStudent(student);
    }
    @Autowired
    private ResultPdfService resultPdfService;

    @Autowired
    private EmailService emailService;

}

