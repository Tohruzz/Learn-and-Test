package com.example.OnlineTest.service;

import com.example.OnlineTest.model.WebRegister;
import com.example.OnlineTest.repository.WebRegisterRepo;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class WebRegisterService {

    private final WebRegisterRepo webRegisterRepo;

    public WebRegisterService(WebRegisterRepo webRegisterRepo) {
        this.webRegisterRepo = webRegisterRepo;
    }

    public List<WebRegister> getAllRegisteredUsers() {
        return webRegisterRepo.findAll();
    }

    public WebRegister studentRegistration(WebRegister user) {
        return webRegisterRepo.save(user);
    }

    public WebRegister getStudentById(Long id) {
        return webRegisterRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Student not found"));
    }
}

