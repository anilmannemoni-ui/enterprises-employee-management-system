package net.javaguides.springboot.service;

import lombok.RequiredArgsConstructor;
import net.javaguides.springboot.dto.LeaveDTO;
import net.javaguides.springboot.exception.ResourceNotFoundException;
import net.javaguides.springboot.model.Employee;
import net.javaguides.springboot.model.Leave;
import net.javaguides.springboot.model.Notification;
import net.javaguides.springboot.model.User;
import net.javaguides.springboot.repository.EmployeeRepository;
import net.javaguides.springboot.repository.LeaveRepository;
import net.javaguides.springboot.repository.NotificationRepository;
import net.javaguides.springboot.repository.UserRepository;
import net.javaguides.springboot.security.SecurityUtils;
import net.javaguides.springboot.security.UserDetailsImpl;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class LeaveService {

    private final LeaveRepository leaveRepository;
    private final EmployeeRepository employeeRepository;
    private final UserRepository userRepository;
    private final NotificationRepository notificationRepository;

    public List<LeaveDTO> getAll(String status) {
        List<Leave> leaves = (status == null || status.isBlank())
                ? leaveRepository.findAll()
                : leaveRepository.findByStatusOrderByCreatedAtDesc(status);
        if (!SecurityUtils.isAdminOrHr()) {
            Long empId = SecurityUtils.getCurrentUser().getEmployeeId();
            leaves = leaves.stream().filter(l -> l.getEmployee().getId().equals(empId)).toList();
        }
        return leaves.stream().map(LeaveDTO::fromEntity).toList();
    }

    @Transactional
    public LeaveDTO apply(LeaveDTO dto) {
        UserDetailsImpl current = SecurityUtils.getCurrentUser();
        Long employeeId = dto.getEmployeeId() != null ? dto.getEmployeeId() : current.getEmployeeId();
        if (employeeId == null) {
            throw new IllegalArgumentException("Employee ID required");
        }
        if (!SecurityUtils.isAdminOrHr() && !employeeId.equals(current.getEmployeeId())) {
            throw new IllegalArgumentException("Access denied");
        }
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found"));
        Leave leave = Leave.builder()
                .employee(employee)
                .leaveType(dto.getLeaveType())
                .fromDate(dto.getFromDate())
                .toDate(dto.getToDate())
                .reason(dto.getReason())
                .status("PENDING")
                .build();
        Leave saved = leaveRepository.save(leave);
        notifyAdmins("New Leave Request", employee.getFirstName() + " applied for leave");
        return LeaveDTO.fromEntity(saved);
    }

    @Transactional
    public LeaveDTO updateStatus(Long id, String status, String approvedBy) {
        if (!SecurityUtils.isAdminOrHr()) {
            throw new IllegalArgumentException("Access denied");
        }
        Leave leave = leaveRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Leave not found"));
        leave.setStatus(status);
        leave.setApprovedBy(approvedBy);
        Leave saved = leaveRepository.save(leave);
        userRepository.findAll().stream()
                .filter(u -> u.getEmployee() != null && u.getEmployee().getId().equals(leave.getEmployee().getId()))
                .findFirst()
                .ifPresent(u -> notificationRepository.save(Notification.builder()
                        .recipient(u)
                        .title("Leave " + status)
                        .message("Your leave request has been " + status.toLowerCase())
                        .type(status.equals("APPROVED") ? "SUCCESS" : "WARNING")
                        .build()));
        return LeaveDTO.fromEntity(saved);
    }

    private void notifyAdmins(String title, String message) {
        userRepository.findAll().stream()
                .filter(u -> u.getRole().name().equals("ADMIN") || u.getRole().name().equals("HR"))
                .forEach(u -> notificationRepository.save(Notification.builder()
                        .recipient(u).title(title).message(message).type("INFO").build()));
    }
}
