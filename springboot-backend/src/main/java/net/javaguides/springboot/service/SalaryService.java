package net.javaguides.springboot.service;

import lombok.RequiredArgsConstructor;
import net.javaguides.springboot.dto.SalaryDTO;
import net.javaguides.springboot.exception.ResourceNotFoundException;
import net.javaguides.springboot.model.Employee;
import net.javaguides.springboot.model.Salary;
import net.javaguides.springboot.repository.EmployeeRepository;
import net.javaguides.springboot.repository.SalaryRepository;
import net.javaguides.springboot.security.SecurityUtils;
import net.javaguides.springboot.security.UserDetailsImpl;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class SalaryService {

    private final SalaryRepository salaryRepository;
    private final EmployeeRepository employeeRepository;

    public List<SalaryDTO> getAll() {
        checkAdminOrHr();
        return salaryRepository.findAll().stream().map(SalaryDTO::fromEntity).toList();
    }

    public List<SalaryDTO> getByEmployee(Long employeeId) {
        UserDetailsImpl current = SecurityUtils.getCurrentUser();
        if (!SecurityUtils.isAdminOrHr() && !employeeId.equals(current.getEmployeeId())) {
            throw new IllegalArgumentException("Access denied");
        }
        return salaryRepository.findByEmployeeIdOrderByYearDescMonthDesc(employeeId)
                .stream().map(SalaryDTO::fromEntity).toList();
    }

    @Transactional
    public SalaryDTO create(SalaryDTO dto) {
        checkAdminOrHr();
        Employee employee = employeeRepository.findById(dto.getEmployeeId())
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found"));
        double net = (dto.getBasicSalary() != null ? dto.getBasicSalary() : 0)
                + (dto.getAllowances() != null ? dto.getAllowances() : 0)
                - (dto.getDeductions() != null ? dto.getDeductions() : 0);
        Salary salary = Salary.builder()
                .employee(employee)
                .basicSalary(dto.getBasicSalary())
                .allowances(dto.getAllowances() != null ? dto.getAllowances() : 0.0)
                .deductions(dto.getDeductions() != null ? dto.getDeductions() : 0.0)
                .netSalary(net)
                .month(dto.getMonth())
                .year(dto.getYear())
                .payDate(dto.getPayDate() != null ? dto.getPayDate() : LocalDate.now())
                .status(dto.getStatus() != null ? dto.getStatus() : "PAID")
                .build();
        return SalaryDTO.fromEntity(salaryRepository.save(salary));
    }

    @Transactional
    public void delete(Long id) {
        checkAdminOrHr();
        salaryRepository.deleteById(id);
    }

    private void checkAdminOrHr() {
        if (!SecurityUtils.isAdminOrHr()) {
            throw new IllegalArgumentException("Access denied");
        }
    }
}
