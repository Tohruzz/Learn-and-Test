package com.example.OnlineTest.service;

import com.example.OnlineTest.model.Admin;
import com.example.OnlineTest.model.Standard;
import com.example.OnlineTest.repository.AdminRepo;
import com.example.OnlineTest.repository.StandardRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AdminService {
    @Autowired
    private StandardRepo standardRepo;
    @Autowired
    private AdminRepo adminRepo;

    public AdminService(AdminRepo adminRepo) {
        this.adminRepo = adminRepo;
    }

    public List<Admin> getAllAdmins() {
        return adminRepo.findAll();
    }

    public Standard addStandard(Standard standard) {
        return standardRepo.save(standard);
    }
}
