package com.example.OnlineTest.controller;

import com.example.OnlineTest.model.Score;
import com.example.OnlineTest.model.WebRegister;
import com.example.OnlineTest.repository.WebRegisterRepo;
import com.example.OnlineTest.service.*;
import jakarta.mail.MessagingException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController

@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class WebRegisterController {

    @Autowired
    private WebRegisterService webRegisterService;

    @Autowired
    private ScoreService scoreService;

    @Autowired
    private EmailService emailService;

    @Autowired
    private ResultPdfService resultPdfService;

    @Autowired
    private WhatsAppService whatsAppService;

    @GetMapping("/all")
    public List<WebRegister> getAllRegisteredUsers() {
        return webRegisterService.getAllRegisteredUsers();
    }

    @PostMapping("/register")
    public WebRegister registerUser(@RequestBody WebRegister user) {
        return webRegisterService.studentRegistration(user);
    }

    @PostMapping("/score")
    public Score submitScore(@RequestBody Score score) throws MessagingException {

        WebRegister student =
                webRegisterService.getStudentById(score.getStudent().getId());

        score.setStudent(student);

        Score savedScore = scoreService.addScore(score);

        byte[] pdfBytes =
                resultPdfService.generateResultPdf(savedScore);

        emailService.sendScoreEmailWithPdf(
                student.getEmail(),
                student.getFullName(),
                pdfBytes
        );

        whatsAppService.sendScoreMessage(
                student.getMobile(),
                student.getFullName(),
                savedScore.getSubjectName(),
                savedScore.getScore()
        );

        return savedScore;
    }

    @GetMapping("/{studentId}/scores")
    public List<Score> getStudentScores(@PathVariable Long studentId) {
        return scoreService.getScoresByStudent(
                webRegisterService.getStudentById(studentId)
        );
    }


}
