package com.example.OnlineTest.repository;

import com.example.OnlineTest.model.Score;
import com.example.OnlineTest.model.WebRegister;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
 @Repository
public interface ScoreRepo extends JpaRepository<Score, Long> {

    List<Score> findByStudent(WebRegister student);

    List<Score> findByStudentId(Long studentId);
}

