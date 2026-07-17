package net.javaguides.springboot.service;

import lombok.RequiredArgsConstructor;
import net.javaguides.springboot.dto.DashboardStatsDTO;
import net.javaguides.springboot.dto.UserDTO;
import net.javaguides.springboot.model.ERole;
import net.javaguides.springboot.model.Employee;
import net.javaguides.springboot.model.User;
import net.javaguides.springboot.repository.*;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final EmployeeRepository employeeRepository;
    private final DepartmentRepository departmentRepository;
    private final LeaveRepository leaveRepository;
    private final AttendanceRepository attendanceRepository;
    private final SalaryRepository salaryRepository;
    private final UserRepository userRepository;

    public DashboardStatsDTO getStats() {
        long total = employeeRepository.count();
        long active = employeeRepository.countByStatus("ACTIVE");
        long onLeave = leaveRepository.countByStatus("APPROVED");

        LocalDate today = LocalDate.now();
        long presentToday = attendanceRepository.countByStatusAndDate("PRESENT", today);
        double attendancePct = total > 0 ? (presentToday * 100.0 / total) : 0;

        double salaryExpense = salaryRepository.findAll().stream()
                .mapToDouble(s -> s.getNetSalary() != null ? s.getNetSalary() : 0)
                .sum();

        List<Map<String, Object>> recentEmployees = employeeRepository.findAll().stream()
                .sorted(Comparator.comparing(Employee::getId).reversed())
                .limit(5)
                .map(e -> {
                    Map<String, Object> m = new HashMap<>();
                    m.put("id", e.getId());
                    m.put("name", e.getFirstName() + " " + e.getLastName());
                    m.put("department", e.getDepartment() != null ? e.getDepartment().getName() : "N/A");
                    m.put("status", e.getStatus());
                    return m;
                }).toList();

        List<Map<String, Object>> pendingLeaves = leaveRepository.findByStatusOrderByCreatedAtDesc("PENDING")
                .stream().limit(5).map(l -> {
                    Map<String, Object> m = new HashMap<>();
                    m.put("id", l.getId());
                    m.put("employee", l.getEmployee().getFirstName() + " " + l.getEmployee().getLastName());
                    m.put("type", l.getLeaveType());
                    m.put("from", l.getFromDate().toString());
                    m.put("to", l.getToDate().toString());
                    return m;
                }).toList();

        List<Map<String, Object>> monthlyHiring = buildMonthlyHiring();
        List<Map<String, Object>> attendanceBreakdown = buildAttendanceBreakdown(today);
        List<Map<String, Object>> departmentHeadcount = buildDepartmentHeadcount();
        List<Map<String, Object>> salaryTrend = buildSalaryTrend();

        return DashboardStatsDTO.builder()
                .totalEmployees(total)
                .activeEmployees(active)
                .onLeave(onLeave)
                .totalDepartments(departmentRepository.count())
                .attendancePercent(Math.round(attendancePct * 10) / 10.0)
                .salaryExpense(salaryExpense)
                .recentEmployees(recentEmployees)
                .pendingLeaves(pendingLeaves)
                .monthlyHiring(monthlyHiring)
                .attendanceBreakdown(attendanceBreakdown)
                .departmentHeadcount(departmentHeadcount)
                .salaryTrend(salaryTrend)
                .build();
    }

    public List<UserDTO> getAllUsers() {
        return userRepository.findAll().stream().map(UserDTO::fromEntity).toList();
    }

    public UserDTO assignRole(Long userId, ERole role) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new net.javaguides.springboot.exception.ResourceNotFoundException("User not found"));
        user.setRole(role);
        return UserDTO.fromEntity(userRepository.save(user));
    }

    private List<Map<String, Object>> buildMonthlyHiring() {
        Map<String, Long> byMonth = employeeRepository.findAll().stream()
                .filter(e -> e.getJoinDate() != null)
                .collect(Collectors.groupingBy(
                        e -> e.getJoinDate().getYear() + "-" + String.format("%02d", e.getJoinDate().getMonthValue()),
                        Collectors.counting()));
        return byMonth.entrySet().stream()
                .sorted(Map.Entry.comparingByKey())
                .map(e -> {
                    Map<String, Object> m = new HashMap<>();
                    m.put("month", e.getKey());
                    m.put("count", e.getValue());
                    return m;
                }).toList();
    }

    private List<Map<String, Object>> buildAttendanceBreakdown(LocalDate date) {
        String[] statuses = {"PRESENT", "ABSENT", "HALF_DAY", "ON_LEAVE"};
        List<Map<String, Object>> result = new ArrayList<>();
        for (String status : statuses) {
            Map<String, Object> m = new HashMap<>();
            m.put("name", status);
            m.put("value", attendanceRepository.countByStatusAndDate(status, date));
            result.add(m);
        }
        return result;
    }

    private List<Map<String, Object>> buildDepartmentHeadcount() {
        return departmentRepository.findAll().stream().map(d -> {
            Map<String, Object> m = new HashMap<>();
            m.put("name", d.getName());
            m.put("count", employeeRepository.countByDepartmentId(d.getId()));
            return m;
        }).toList();
    }

    private List<Map<String, Object>> buildSalaryTrend() {
        Map<String, Double> byMonth = salaryRepository.findAll().stream()
                .filter(s -> s.getYear() != null && s.getMonth() != null)
                .collect(Collectors.groupingBy(
                        s -> s.getYear() + "-" + String.format("%02d", s.getMonth()),
                        Collectors.summingDouble(s -> s.getNetSalary() != null ? s.getNetSalary() : 0)));
        return byMonth.entrySet().stream()
                .sorted(Map.Entry.comparingByKey())
                .map(e -> {
                    Map<String, Object> m = new HashMap<>();
                    m.put("month", e.getKey());
                    m.put("amount", e.getValue());
                    return m;
                }).toList();
    }
}
