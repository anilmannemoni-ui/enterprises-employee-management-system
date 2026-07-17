package net.javaguides.springboot.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Map;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DashboardStatsDTO {
    private long totalEmployees;
    private long activeEmployees;
    private long onLeave;
    private long totalDepartments;
    private double attendancePercent;
    private double salaryExpense;
    private List<Map<String, Object>> recentEmployees;
    private List<Map<String, Object>> pendingLeaves;
    private List<Map<String, Object>> monthlyHiring;
    private List<Map<String, Object>> attendanceBreakdown;
    private List<Map<String, Object>> departmentHeadcount;
    private List<Map<String, Object>> salaryTrend;
}
