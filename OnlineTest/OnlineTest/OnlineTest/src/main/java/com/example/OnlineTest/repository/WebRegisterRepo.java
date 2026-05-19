package com.example.OnlineTest.repository;

import com.example.OnlineTest.model.WebRegister;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface WebRegisterRepo extends JpaRepository<WebRegister, Long> {
}
