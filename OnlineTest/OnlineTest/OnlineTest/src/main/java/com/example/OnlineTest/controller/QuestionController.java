package com.example.OnlineTest.controller;

import com.example.OnlineTest.model.Question;
import com.example.OnlineTest.repository.QuestionRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/questions")
@CrossOrigin("*")
public class QuestionController {

    @Autowired
    private QuestionRepo questionRepo;
    @PostMapping
    public Question addQuestion(@RequestBody Question question) {
        return questionRepo.save(question);
    }
    @GetMapping
    public List<Question> getQuestions(
            @RequestParam Long standardId,
            @RequestParam Long subjectId) {

        return questionRepo
                .findByStandard_IdAndSubject_Id(standardId, subjectId);
    }
}

