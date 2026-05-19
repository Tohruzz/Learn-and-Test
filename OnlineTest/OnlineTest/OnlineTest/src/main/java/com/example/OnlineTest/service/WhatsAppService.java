package com.example.OnlineTest.service;

import com.twilio.Twilio;
import com.twilio.rest.api.v2010.account.Message;
import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class WhatsAppService {

    @Value("${twilio.account.sid}")
    private String accountSid;

    @Value("${twilio.auth.token}")
    private String authToken;

    @Value("${twilio.whatsapp.from}")
    private String fromNumber;

    @PostConstruct
    public void init() {
        Twilio.init(accountSid, authToken);
        System.out.println("Twilio initialized with SID: " + accountSid);
    }

    /**
     * Send WhatsApp message to student with test score.
     *
     * @param toNumber    Recipient mobile number (with or without country code)
     * @param studentName Student full name
     * @param subject     Subject name
     * @param score       Score obtained
     */
    public void sendScoreMessage(String toNumber, String studentName, String subject, int score) {

        // ✅ Ensure number has country code, default +91 for India
        if (!toNumber.startsWith("+")) {
            toNumber = "+91" + toNumber;
        }

        String messageBody = "📘 *Online Test Result*\n\n" +
                "👤 Student: " + studentName + "\n" +
                "📚 Subject: " + subject + "\n" +
                "🏆 Score: " + score + "\n\n" +
                "Best wishes!\nOnline Test Team";

        try {
            Message message = Message.creator(
                    new com.twilio.type.PhoneNumber("whatsapp:" + toNumber),
                    new com.twilio.type.PhoneNumber(fromNumber),
                    messageBody
            ).create();

            System.out.println("WhatsApp message sent! SID: " + message.getSid());

        } catch (Exception e) {
            System.err.println("Error sending WhatsApp message to " + toNumber);
            e.printStackTrace();
        }
    }

    /**
     * Simple test method to verify WhatsApp works
     */
    public void testWhatsApp() {
        sendScoreMessage("+91XXXXXXXXXX", "Test Student", "Math", 100);
    }
}
