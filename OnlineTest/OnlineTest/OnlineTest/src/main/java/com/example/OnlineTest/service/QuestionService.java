package com.example.OnlineTest.service;

import com.example.OnlineTest.model.Question;
import com.example.OnlineTest.repository.QuestionRepo;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class QuestionService {

    private final QuestionRepo questionRepo;

    public QuestionService(QuestionRepo questionRepo) {
        this.questionRepo = questionRepo;
    }

    public List<Question> getQuestions(Long standardId, Long subjectId) {
        return questionRepo.findByStandard_IdAndSubject_Id(standardId, subjectId);
    }
}
