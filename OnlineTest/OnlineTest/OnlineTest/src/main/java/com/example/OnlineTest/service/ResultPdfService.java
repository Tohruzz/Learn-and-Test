package com.example.OnlineTest.service;

import com.example.OnlineTest.model.Score;
import com.example.OnlineTest.repository.QuestionRepo;

import com.itextpdf.io.image.ImageDataFactory;
import com.itextpdf.kernel.colors.DeviceRgb;
import com.itextpdf.kernel.geom.PageSize;
import com.itextpdf.kernel.pdf.PdfDocument;
import com.itextpdf.kernel.pdf.PdfWriter;
import com.itextpdf.kernel.pdf.canvas.PdfCanvas;
import com.itextpdf.layout.Document;
import com.itextpdf.layout.element.Image;
import com.itextpdf.layout.element.Paragraph;
import com.itextpdf.layout.properties.HorizontalAlignment;
import com.itextpdf.layout.properties.TextAlignment;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;

@Service
public class ResultPdfService {
    @Autowired
    private QuestionRepo questionRepository;

    public ResultPdfService(QuestionRepo questionRepository) {
        this.questionRepository = questionRepository;
    }

    public byte[] generateResultPdf(Score score) {
        try {
            ByteArrayOutputStream baos = new ByteArrayOutputStream();
            PdfWriter writer = new PdfWriter(baos);
            PdfDocument pdfDoc = new PdfDocument(writer);

            pdfDoc.addNewPage(PageSize.A4);
            Document document = new Document(pdfDoc);
            document.setMargins(60, 60, 60, 60);

            // ===== BORDER =====
            PdfCanvas canvas = new PdfCanvas(pdfDoc.getFirstPage());
            canvas.setStrokeColor(new DeviceRgb(212, 175, 55));
            canvas.setLineWidth(4);
            canvas.rectangle(30, 30,
                    PageSize.A4.getWidth() - 60,
                    PageSize.A4.getHeight() - 60);
            canvas.stroke();

            // ===== DATE =====
            String completionDate = LocalDate.now()
                    .format(DateTimeFormatter.ofPattern("dd MMMM yyyy"));

            // ===== LOGO =====
            try {
                Image logo = new Image(
                        ImageDataFactory.create(
                                ResultPdfService.class.getResource("/logo.jpeg")
                        )
                );
                logo.setWidth(120);
                logo.setHorizontalAlignment(HorizontalAlignment.CENTER);
                logo.setMarginBottom(20);
                document.add(logo);
            } catch (Exception e) {
                System.out.println("Logo not found, skipping...");
            }


            long totalQuestions =
                    questionRepository.countBySubjectId(score.getSubjectId());


            document.add(centerText("MR ONLINE TEST", 25, true));
            document.add(centerText("Certificate of Achievement", 28, true));
            document.add(centerText("Presented To", 22, true));
            document.add(centerText(score.getStudent().getFullName(), 25, false));

            document.add(centerText(
                    "Subject Name : " + score.getSubjectName(), 22, false));


            document.add(centerText(
                    "Score : " + score.getScore() + " / " + totalQuestions,
                    23,
                    true));

            document.add(new Paragraph(
                    "Date of Completion : " + completionDate)
                    .setFontSize(18)
                    .setBold()
                    .setMarginTop(20)
                    .setTextAlignment(TextAlignment.CENTER));

            document.close();
            return baos.toByteArray();

        } catch (Exception e) {
            e.printStackTrace();
            return null;
        }
    }

    private Paragraph centerText(String text, int size, boolean bold) {
        Paragraph p = new Paragraph(text)
                .setFontSize(size)
                .setTextAlignment(TextAlignment.CENTER)
                .setMarginBottom(12);
        return bold ? p.setBold() : p;
    }
}
