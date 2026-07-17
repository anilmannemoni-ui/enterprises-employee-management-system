package net.javaguides.springboot.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import net.javaguides.springboot.model.Recruitment;

import java.time.LocalDate;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RecruitmentDTO {
    private Long id;
    private String jobTitle;
    private Long departmentId;
    private String departmentName;
    private String description;
    private LocalDate postedDate;
    private LocalDate closingDate;
    private String status;
    private Integer applicantCount;

    public static RecruitmentDTO fromEntity(Recruitment r) {
        return RecruitmentDTO.builder()
                .id(r.getId())
                .jobTitle(r.getJobTitle())
                .departmentId(r.getDepartment() != null ? r.getDepartment().getId() : null)
                .departmentName(r.getDepartment() != null ? r.getDepartment().getName() : null)
                .description(r.getDescription())
                .postedDate(r.getPostedDate())
                .closingDate(r.getClosingDate())
                .status(r.getStatus())
                .applicantCount(r.getApplicantCount())
                .build();
    }
}
