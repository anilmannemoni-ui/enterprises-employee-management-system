package net.javaguides.springboot.config;

import lombok.RequiredArgsConstructor;
import net.javaguides.springboot.model.*;
import net.javaguides.springboot.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.time.LocalTime;

@Component
@RequiredArgsConstructor
public class DataLoader implements CommandLineRunner {

    private final UserRepository userRepository;
    private final EmployeeRepository employeeRepository;
    private final DepartmentRepository departmentRepository;
    private final SalaryRepository salaryRepository;
    private final LeaveRepository leaveRepository;
    private final AttendanceRepository attendanceRepository;
    private final RecruitmentRepository recruitmentRepository;
    private final PerformanceRepository performanceRepository;
    private final HolidayRepository holidayRepository;
    private final NotificationRepository notificationRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (userRepository.count() > 0) return;

        Department engineering = departmentRepository.save(Department.builder()
                .name("Engineering").description("Software development team").build());
        Department hr = departmentRepository.save(Department.builder()
                .name("Human Resources").description("HR and people operations").build());
        Department finance = departmentRepository.save(Department.builder()
                .name("Finance").description("Finance and accounting").build());

        Employee adminEmp = employeeRepository.save(Employee.builder()
                .firstName("System").lastName("Admin")
                .emailId("admin@eems.com").phone("9000000001")
                .position("Administrator").department(engineering)
                .joinDate(LocalDate.of(2020, 1, 15)).status("ACTIVE").baseSalary(120000.0).build());

        Employee hrEmp = employeeRepository.save(Employee.builder()
                .firstName("Sarah").lastName("Johnson")
                .emailId("hr@eems.com").phone("9000000002")
                .position("HR Manager").department(hr)
                .joinDate(LocalDate.of(2021, 3, 10)).status("ACTIVE").baseSalary(95000.0).build());

        Employee emp1 = employeeRepository.save(Employee.builder()
                .firstName("John").lastName("Doe")
                .emailId("john@eems.com").phone("9000000003")
                .position("Software Engineer").department(engineering)
                .joinDate(LocalDate.of(2022, 6, 1)).status("ACTIVE").baseSalary(75000.0).build());

        Employee emp2 = employeeRepository.save(Employee.builder()
                .firstName("Jane").lastName("Smith")
                .emailId("jane@eems.com").phone("9000000004")
                .position("Financial Analyst").department(finance)
                .joinDate(LocalDate.of(2023, 2, 20)).status("ACTIVE").baseSalary(68000.0).build());

        Employee emp3 = employeeRepository.save(Employee.builder()
                .firstName("Mike").lastName("Wilson")
                .emailId("mike@eems.com").phone("9000000005")
                .position("Senior Developer").department(engineering)
                .joinDate(LocalDate.of(2021, 9, 5)).status("ACTIVE").baseSalary(92000.0).build());

        User adminUser = userRepository.save(User.builder()
                .username("admin").password(passwordEncoder.encode("admin123"))
                .email("admin@eems.com").role(ERole.ADMIN).employee(adminEmp).build());

        User hrUser = userRepository.save(User.builder()
                .username("hr").password(passwordEncoder.encode("hr123"))
                .email("hr@eems.com").role(ERole.HR).employee(hrEmp).build());

        User employeeUser = userRepository.save(User.builder()
                .username("employee").password(passwordEncoder.encode("emp123"))
                .email("john@eems.com").role(ERole.EMPLOYEE).employee(emp1).build());

        salaryRepository.save(Salary.builder().employee(emp1).basicSalary(75000.0)
                .allowances(5000.0).deductions(2000.0).netSalary(78000.0)
                .month(6).year(2026).payDate(LocalDate.of(2026, 6, 30)).status("PAID").build());
        salaryRepository.save(Salary.builder().employee(emp2).basicSalary(68000.0)
                .allowances(3000.0).deductions(1500.0).netSalary(69500.0)
                .month(6).year(2026).payDate(LocalDate.of(2026, 6, 30)).status("PAID").build());

        leaveRepository.save(Leave.builder().employee(emp1).leaveType("ANNUAL")
                .fromDate(LocalDate.of(2026, 7, 20)).toDate(LocalDate.of(2026, 7, 22))
                .reason("Family vacation").status("PENDING").build());

        LocalDate today = LocalDate.now();
        for (Employee e : new Employee[]{emp1, emp2, emp3, hrEmp}) {
            attendanceRepository.save(Attendance.builder().employee(e).date(today)
                    .checkIn(LocalTime.of(9, 0)).checkOut(LocalTime.of(18, 0))
                    .status("PRESENT").build());
        }

        recruitmentRepository.save(Recruitment.builder().jobTitle("Frontend Developer")
                .department(engineering).description("React developer needed")
                .postedDate(LocalDate.now()).closingDate(LocalDate.now().plusDays(30))
                .status("OPEN").applicantCount(12).build());

        performanceRepository.save(Performance.builder().employee(emp1).reviewer("Sarah Johnson")
                .reviewDate(LocalDate.of(2026, 1, 15)).rating(4)
                .comments("Strong performance").goals("Lead a project").build());

        holidayRepository.save(Holiday.builder().name("Independence Day")
                .date(LocalDate.of(2026, 8, 15)).type("PUBLIC")
                .description("National holiday").build());
        holidayRepository.save(Holiday.builder().name("Company Foundation Day")
                .date(LocalDate.of(2026, 9, 1)).type("OPTIONAL")
                .description("Optional company holiday").build());

        notificationRepository.save(Notification.builder().recipient(employeeUser)
                .title("Welcome to EEMS").message("Your account has been created successfully.")
                .type("SUCCESS").build());
        notificationRepository.save(Notification.builder().recipient(adminUser)
                .title("System Ready").message("Enterprise Employee Management System is online.")
                .type("INFO").build());
    }
}
