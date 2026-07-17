package net.javaguides.springboot.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import net.javaguides.springboot.model.Performance;

import java.time.LocalDate;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PerformanceDTO {
    private Long id;
    private Long employeeId;
    private String employeeName;
    private String reviewer;
    private LocalDate reviewDate;
    private Integer rating;
    private String comments;
    private String goals;

    public static PerformanceDTO fromEntity(Performance p) {
        return PerformanceDTO.builder()
                .id(p.getId())
                .employeeId(p.getEmployee().getId())
                .employeeName(p.getEmployee().getFirstName() + " " + p.getEmployee().getLastName())
                .reviewer(p.getReviewer())
                .reviewDate(p.getReviewDate())
                .rating(p.getRating())
                .comments(p.getComments())
                .goals(p.getGoals())
                .build();
    }
}
