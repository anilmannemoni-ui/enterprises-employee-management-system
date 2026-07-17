package net.javaguides.springboot.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Table(name = "performance_reviews")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class Performance {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "employee_id", nullable = false)
    private Employee employee;

    @Column(name = "reviewer")
    private String reviewer;

    @Column(name = "review_date")
    private LocalDate reviewDate;

    @Column(name = "rating")
    private Integer rating; // 1-5

    @Column(name = "comments", length = 1000)
    private String comments;

    @Column(name = "goals", length = 500)
    private String goals;
}
