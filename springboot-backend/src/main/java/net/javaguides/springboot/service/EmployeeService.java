package net.javaguides.springboot.service;

import lombok.RequiredArgsConstructor;
import net.javaguides.springboot.dto.EmployeeDTO;
import net.javaguides.springboot.exception.ResourceNotFoundException;
import net.javaguides.springboot.model.Department;
import net.javaguides.springboot.model.Employee;
import net.javaguides.springboot.repository.DepartmentRepository;
import net.javaguides.springboot.repository.EmployeeRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class EmployeeService {

    private final EmployeeRepository employeeRepository;
    private final DepartmentRepository departmentRepository;

    public List<EmployeeDTO> getAll(String search) {
        List<Employee> employees = (search == null || search.isBlank())
                ? employeeRepository.findAll()
                : employeeRepository.findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCaseOrEmailIdContainingIgnoreCase(
                        search, search, search);
        return employees.stream().map(EmployeeDTO::fromEntity).toList();
    }

    public EmployeeDTO getById(Long id) {
        return EmployeeDTO.fromEntity(findEmployee(id));
    }

    @Transactional
    public EmployeeDTO create(EmployeeDTO dto) {
        Employee employee = mapToEntity(new Employee(), dto);
        return EmployeeDTO.fromEntity(employeeRepository.save(employee));
    }

    @Transactional
    public EmployeeDTO update(Long id, EmployeeDTO dto) {
        Employee employee = findEmployee(id);
        mapToEntity(employee, dto);
        return EmployeeDTO.fromEntity(employeeRepository.save(employee));
    }

    @Transactional
    public void delete(Long id) {
        employeeRepository.delete(findEmployee(id));
    }

    private Employee findEmployee(Long id) {
        return employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found with id: " + id));
    }

    private Employee mapToEntity(Employee employee, EmployeeDTO dto) {
        employee.setFirstName(dto.getFirstName());
        employee.setLastName(dto.getLastName());
        employee.setEmailId(dto.getEmailId());
        employee.setPhone(dto.getPhone());
        employee.setPosition(dto.getPosition());
        employee.setJoinDate(dto.getJoinDate());
        employee.setStatus(dto.getStatus() != null ? dto.getStatus() : "ACTIVE");
        employee.setBaseSalary(dto.getBaseSalary());
        if (dto.getDepartmentId() != null) {
            Department dept = departmentRepository.findById(dto.getDepartmentId())
                    .orElseThrow(() -> new ResourceNotFoundException("Department not found"));
            employee.setDepartment(dept);
        } else {
            employee.setDepartment(null);
        }
        return employee;
    }
}
