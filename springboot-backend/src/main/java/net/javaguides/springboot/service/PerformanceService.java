package net.javaguides.springboot.service;

import lombok.RequiredArgsConstructor;
import net.javaguides.springboot.dto.PerformanceDTO;
import net.javaguides.springboot.exception.ResourceNotFoundException;
import net.javaguides.springboot.model.Employee;
import net.javaguides.springboot.model.Performance;
import net.javaguides.springboot.repository.EmployeeRepository;
import net.javaguides.springboot.repository.PerformanceRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PerformanceService {

    private final PerformanceRepository performanceRepository;
    private final EmployeeRepository employeeRepository;

    public List<PerformanceDTO> getAll() {
        return performanceRepository.findAll().stream().map(PerformanceDTO::fromEntity).toList();
    }

    public List<PerformanceDTO> getByEmployee(Long employeeId) {
        return performanceRepository.findByEmployeeIdOrderByReviewDateDesc(employeeId)
                .stream().map(PerformanceDTO::fromEntity).toList();
    }

    @Transactional
    public PerformanceDTO create(PerformanceDTO dto) {
        Employee employee = employeeRepository.findById(dto.getEmployeeId())
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found"));
        Performance p = Performance.builder()
                .employee(employee)
                .reviewer(dto.getReviewer())
                .reviewDate(dto.getReviewDate())
                .rating(dto.getRating())
                .comments(dto.getComments())
                .goals(dto.getGoals())
                .build();
        return PerformanceDTO.fromEntity(performanceRepository.save(p));
    }

    @Transactional
    public void delete(Long id) {
        performanceRepository.deleteById(id);
    }
}
