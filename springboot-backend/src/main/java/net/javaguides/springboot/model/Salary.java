package net.javaguides.springboot.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Table(name = "salaries")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class Salary {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "employee_id", nullable = false)
    private Employee employee;

    @Column(name = "basic_salary")
    private Double basicSalary;

    @Column(name = "allowances")
    @Builder.Default
    private Double allowances = 0.0;

    @Column(name = "deductions")
    @Builder.Default
    private Double deductions = 0.0;

    @Column(name = "net_salary")
    private Double netSalary;

    @Column(name = "salary_month")
    private Integer month;

    @Column(name = "salary_year")
    private Integer year;

    @Column(name = "pay_date")
    private LocalDate payDate;

    @Column(name = "status")
    @Builder.Default
    private String status = "PENDING"; // PENDING, PAID
}
