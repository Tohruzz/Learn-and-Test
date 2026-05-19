package com.example.OnlineTest.repository;

import com.example.OnlineTest.model.Standard;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface StandardRepo extends JpaRepository<Standard, Long> {


}
