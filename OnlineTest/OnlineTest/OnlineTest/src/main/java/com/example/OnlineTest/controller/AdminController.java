package com.example.OnlineTest.controller;

import com.example.OnlineTest.model.Admin;
import com.example.OnlineTest.model.Standard;
import com.example.OnlineTest.model.Subject;
import com.example.OnlineTest.repository.StandardRepo;
import com.example.OnlineTest.repository.SubjectRepo;
import com.example.OnlineTest.service.AdminService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/admin")
public class AdminController {
    @Autowired
    private AdminService adminService;

    @Autowired
    private StandardRepo standardRepo;

    @Autowired
    private SubjectRepo subjectRepo;

    @Autowired
    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }


    @GetMapping("/all")
    public List<Admin> getAllAdmins() {
        return adminService.getAllAdmins();
    }

    @PostMapping("/standards")
    public Standard addStandard(@RequestBody Standard standard) {

        return adminService.addStandard(standard);
    }


    @GetMapping("/standards")
    public List<Standard> getStandards() {
        return standardRepo.findAll();
    }


    @PostMapping("/subjects")
    public Subject addSubject(@RequestBody Subject subject) {

        if (subject.getStandardId() == null) {
            throw new RuntimeException("Standard ID is required");
        }

        return subjectRepo.save(subject);
    }



    @GetMapping("/subjects")
    public List<Subject> getSubjects() {
        return subjectRepo.findAll();
    }

    @GetMapping("/subjects/byStandard")
    public List<Subject> getSubjectsByStandard(@RequestParam Long standardId) {
        return subjectRepo.findByStandardId(standardId);
    }
}
