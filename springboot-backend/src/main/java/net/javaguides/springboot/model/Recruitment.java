package net.javaguides.springboot.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Table(name = "recruitments")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class Recruitment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "job_title", nullable = false)
    private String jobTitle;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "department_id")
    private Department department;

    @Column(name = "description", length = 1000)
    private String description;

    @Column(name = "posted_date")
    private LocalDate postedDate;

    @Column(name = "closing_date")
    private LocalDate closingDate;

    @Column(name = "status")
    @Builder.Default
    private String status = "OPEN"; // OPEN, CLOSED, ON_HOLD

    @Column(name = "applicant_count")
    @Builder.Default
    private Integer applicantCount = 0;
}
