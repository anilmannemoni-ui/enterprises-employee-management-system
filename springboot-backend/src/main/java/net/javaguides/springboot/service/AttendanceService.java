package net.javaguides.springboot.service;

import lombok.RequiredArgsConstructor;
import net.javaguides.springboot.dto.AttendanceDTO;
import net.javaguides.springboot.exception.ResourceNotFoundException;
import net.javaguides.springboot.model.Attendance;
import net.javaguides.springboot.model.Employee;
import net.javaguides.springboot.repository.AttendanceRepository;
import net.javaguides.springboot.repository.EmployeeRepository;
import net.javaguides.springboot.security.SecurityUtils;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AttendanceService {

    private final AttendanceRepository attendanceRepository;
    private final EmployeeRepository employeeRepository;

    public List<AttendanceDTO> getAll(LocalDate date) {
        List<Attendance> records = (date != null)
                ? attendanceRepository.findByDate(date)
                : attendanceRepository.findAll();
        if (!SecurityUtils.isAdminOrHr()) {
            Long empId = SecurityUtils.getCurrentUser().getEmployeeId();
            records = records.stream().filter(a -> a.getEmployee().getId().equals(empId)).toList();
        }
        return records.stream().map(AttendanceDTO::fromEntity).toList();
    }

    public List<AttendanceDTO> getByEmployee(Long employeeId) {
        if (!SecurityUtils.isAdminOrHr()
                && !employeeId.equals(SecurityUtils.getCurrentUser().getEmployeeId())) {
            throw new IllegalArgumentException("Access denied");
        }
        return attendanceRepository.findByEmployeeIdOrderByDateDesc(employeeId)
                .stream().map(AttendanceDTO::fromEntity).toList();
    }

    @Transactional
    public AttendanceDTO mark(AttendanceDTO dto) {
        Long employeeId = dto.getEmployeeId();
        if (!SecurityUtils.isAdminOrHr()) {
            employeeId = SecurityUtils.getCurrentUser().getEmployeeId();
        }
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found"));
        Attendance attendance = attendanceRepository
                .findByEmployeeIdAndDate(employeeId, dto.getDate() != null ? dto.getDate() : LocalDate.now())
                .orElse(Attendance.builder()
                        .employee(employee)
                        .date(dto.getDate() != null ? dto.getDate() : LocalDate.now())
                        .build());
        if (dto.getCheckIn() != null) attendance.setCheckIn(dto.getCheckIn());
        if (dto.getCheckOut() != null) attendance.setCheckOut(dto.getCheckOut());
        if (dto.getStatus() != null) attendance.setStatus(dto.getStatus());
        return AttendanceDTO.fromEntity(attendanceRepository.save(attendance));
    }
}
