package com.example.OnlineTest.service;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    public void sendScoreEmailWithPdf(String to, String studentName, byte[] pdfBytes) throws MessagingException {

        MimeMessage message = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message, true);

        helper.setTo(to);
        helper.setSubject("Online Test Result");
        helper.setText("Hello " + studentName + ",\n\nPlease find attached your test result.\n\nBest regards,\nOnline Test Team");

        // Attach PDF
        helper.addAttachment("Test_Result.pdf", new ByteArrayResource(pdfBytes));

        mailSender.send(message);
    }
}
