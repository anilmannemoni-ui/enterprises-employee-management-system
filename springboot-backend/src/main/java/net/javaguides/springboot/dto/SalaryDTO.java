package net.javaguides.springboot.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import net.javaguides.springboot.model.Salary;

import java.time.LocalDate;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SalaryDTO {
    private Long id;
    private Long employeeId;
    private String employeeName;
    private Double basicSalary;
    private Double allowances;
    private Double deductions;
    private Double netSalary;
    private Integer month;
    private Integer year;
    private LocalDate payDate;
    private String status;

    public static SalaryDTO fromEntity(Salary s) {
        return SalaryDTO.builder()
                .id(s.getId())
                .employeeId(s.getEmployee().getId())
                .employeeName(s.getEmployee().getFirstName() + " " + s.getEmployee().getLastName())
                .basicSalary(s.getBasicSalary())
                .allowances(s.getAllowances())
                .deductions(s.getDeductions())
                .netSalary(s.getNetSalary())
                .month(s.getMonth())
                .year(s.getYear())
                .payDate(s.getPayDate())
                .status(s.getStatus())
                .build();
    }
}
