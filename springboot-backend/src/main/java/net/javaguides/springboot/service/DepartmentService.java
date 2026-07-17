package net.javaguides.springboot.service;

import lombok.RequiredArgsConstructor;
import net.javaguides.springboot.dto.DepartmentDTO;
import net.javaguides.springboot.exception.ResourceNotFoundException;
import net.javaguides.springboot.model.Department;
import net.javaguides.springboot.repository.DepartmentRepository;
import net.javaguides.springboot.repository.EmployeeRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class DepartmentService {

    private final DepartmentRepository departmentRepository;
    private final EmployeeRepository employeeRepository;

    public List<DepartmentDTO> getAll() {
        return departmentRepository.findAll().stream()
                .map(d -> DepartmentDTO.fromEntity(d, employeeRepository.countByDepartmentId(d.getId())))
                .toList();
    }

    public DepartmentDTO getById(Long id) {
        Department dept = findDepartment(id);
        return DepartmentDTO.fromEntity(dept, employeeRepository.countByDepartmentId(id));
    }

    @Transactional
    public DepartmentDTO create(DepartmentDTO dto) {
        if (departmentRepository.existsByName(dto.getName())) {
            throw new IllegalArgumentException("Department name already exists");
        }
        Department dept = Department.builder()
                .name(dto.getName())
                .description(dto.getDescription())
                .build();
        return DepartmentDTO.fromEntity(departmentRepository.save(dept), 0);
    }

    @Transactional
    public DepartmentDTO update(Long id, DepartmentDTO dto) {
        Department dept = findDepartment(id);
        dept.setName(dto.getName());
        dept.setDescription(dto.getDescription());
        return DepartmentDTO.fromEntity(departmentRepository.save(dept),
                employeeRepository.countByDepartmentId(id));
    }

    @Transactional
    public void delete(Long id) {
        departmentRepository.delete(findDepartment(id));
    }

    private Department findDepartment(Long id) {
        return departmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Department not found with id: " + id));
    }
}
