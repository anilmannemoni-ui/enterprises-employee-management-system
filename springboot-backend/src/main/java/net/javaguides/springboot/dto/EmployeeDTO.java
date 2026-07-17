package net.javaguides.springboot.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import net.javaguides.springboot.model.Employee;

import java.time.LocalDate;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class EmployeeDTO {
    private Long id;
    private String firstName;
    private String lastName;
    private String emailId;
    private String phone;
    private String position;
    private Long departmentId;
    private String departmentName;
    private LocalDate joinDate;
    private String status;
    private Double baseSalary;

    public static EmployeeDTO fromEntity(Employee e) {
        return EmployeeDTO.builder()
                .id(e.getId())
                .firstName(e.getFirstName())
                .lastName(e.getLastName())
                .emailId(e.getEmailId())
                .phone(e.getPhone())
                .position(e.getPosition())
                .departmentId(e.getDepartment() != null ? e.getDepartment().getId() : null)
                .departmentName(e.getDepartment() != null ? e.getDepartment().getName() : null)
                .joinDate(e.getJoinDate())
                .status(e.getStatus())
                .baseSalary(e.getBaseSalary())
                .build();
    }
}
