package com.example.OnlineTest.repository;

import com.example.OnlineTest.model.Question;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface QuestionRepo extends JpaRepository<Question, Long> {

    List<Question> findByStandard_IdAndSubject_Id(Long standardId, Long subjectId);
    @Query("SELECT COUNT(q) FROM Question q WHERE q.subject.id = :subjectId")
    long countBySubjectId(Long subjectId);
}
