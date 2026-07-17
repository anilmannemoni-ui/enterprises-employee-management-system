package net.javaguides.springboot.config;

import java.time.LocalDate;
import java.time.LocalTime;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import lombok.RequiredArgsConstructor;
import net.javaguides.springboot.model.Attendance;
import net.javaguides.springboot.model.Department;
import net.javaguides.springboot.model.ERole;
import net.javaguides.springboot.model.Employee;
import net.javaguides.springboot.model.Holiday;
import net.javaguides.springboot.model.Salary;
import net.javaguides.springboot.model.User;
import net.javaguides.springboot.repository.AttendanceRepository;
import net.javaguides.springboot.repository.DepartmentRepository;
import net.javaguides.springboot.repository.EmployeeRepository;
import net.javaguides.springboot.repository.HolidayRepository;
import net.javaguides.springboot.repository.LeaveRepository;
import net.javaguides.springboot.repository.NotificationRepository;
import net.javaguides.springboot.repository.SalaryRepository;
import net.javaguides.springboot.repository.UserRepository;

@Configuration
@RequiredArgsConstructor
public class DataInitializer {

    @Bean
    CommandLineRunner initDatabase(
            UserRepository userRepository,
            DepartmentRepository departmentRepository,
            EmployeeRepository employeeRepository,
            SalaryRepository salaryRepository,
            HolidayRepository holidayRepository,
            AttendanceRepository attendanceRepository,
            NotificationRepository notificationRepository,
            LeaveRepository leaveRepository,
            PasswordEncoder passwordEncoder) {
        return args -> {
            try {
                // Force clear all tables to fix credentials (ignore FK constraints via TRUNCATE)
                notificationRepository.deleteAll();
                leaveRepository.deleteAll();
                attendanceRepository.deleteAll();
                salaryRepository.deleteAll();
                userRepository.deleteAll();
                employeeRepository.deleteAll();
                departmentRepository.deleteAll();
                holidayRepository.deleteAll();
                System.out.println("✅ All tables cleared successfully");
            } catch (Exception e) {
                System.out.println("⚠️ Skipping table clear: " + e.getMessage());
            }

            // ── 1. Departments ────────────────────────────────────────────
            Department eng  = departmentRepository.save(Department.builder()
                    .name("Engineering")
                    .description("Software Development & Architecture")
                    .build());
            Department hr   = departmentRepository.save(Department.builder()
                    .name("Human Resources")
                    .description("HR, Recruitment & Operations")
                    .build());
            Department sales= departmentRepository.save(Department.builder()
                    .name("Sales")
                    .description("Sales & Business Development")
                    .build());
            Department fin  = departmentRepository.save(Department.builder()
                    .name("Finance")
                    .description("Finance & Accounting")
                    .build());
            Department mkt  = departmentRepository.save(Department.builder()
                    .name("Marketing")
                    .description("Marketing & Brand Management")
                    .build());

            // ── 2. Employees ──────────────────────────────────────────────
            Employee e1 = employeeRepository.save(Employee.builder()
                    .firstName("John").lastName("Doe")
                    .emailId("john.doe@company.com").position("Senior Software Engineer")
                    .department(eng).baseSalary(95000.0)
                    .joinDate(LocalDate.of(2023, 6, 15)).status("ACTIVE").build());

            Employee e2 = employeeRepository.save(Employee.builder()
                    .firstName("Jane").lastName("Smith")
                    .emailId("jane.smith@company.com").position("HR Manager")
                    .department(hr).baseSalary(75000.0)
                    .joinDate(LocalDate.of(2023, 3, 1)).status("ACTIVE").build());

            Employee e3 = employeeRepository.save(Employee.builder()
                    .firstName("Robert").lastName("Johnson")
                    .emailId("robert.j@company.com").position("Sales Director")
                    .department(sales).baseSalary(85000.0)
                    .joinDate(LocalDate.of(2024, 9, 10)).status("ACTIVE").build());

            Employee e4 = employeeRepository.save(Employee.builder()
                    .firstName("Emily").lastName("Davis")
                    .emailId("emily.d@company.com").position("Financial Analyst")
                    .department(fin).baseSalary(65000.0)
                    .joinDate(LocalDate.of(2025, 1, 5)).status("ACTIVE").build());

            Employee e5 = employeeRepository.save(Employee.builder()
                    .firstName("Michael").lastName("Wilson")
                    .emailId("michael.w@company.com").position("Marketing Lead")
                    .department(mkt).baseSalary(80000.0)
                    .joinDate(LocalDate.of(2024, 11, 20)).status("ACTIVE").build());

            // ── 3. Users (Admin, HR, Employees) ──────────────────────────
            userRepository.save(User.builder()
                    .username("admin").password(passwordEncoder.encode("admin123"))
                    .email("admin@company.com").role(ERole.ADMIN).build());

            userRepository.save(User.builder()
                    .username("hr").password(passwordEncoder.encode("hr123"))
                    .email("hr@company.com").role(ERole.HR).employee(e2).build());

            userRepository.save(User.builder()
                    .username("john").password(passwordEncoder.encode("john123"))
                    .email("john.doe@company.com").role(ERole.EMPLOYEE).employee(e1).build());

            userRepository.save(User.builder()
                    .username("jane").password(passwordEncoder.encode("jane123"))
                    .email("jane.davis@company.com").role(ERole.EMPLOYEE).employee(e4).build());

            // ── 4. Salaries ───────────────────────────────────────────────
            salaryRepository.save(Salary.builder().employee(e1).basicSalary(95000.0)
                    .allowances(5000.0).deductions(3000.0)
                    .netSalary(97000.0).month(1).year(2025).payDate(LocalDate.now().withDayOfMonth(1)).status("PAID").build());

            salaryRepository.save(Salary.builder().employee(e2).basicSalary(75000.0)
                    .allowances(4000.0).deductions(2500.0)
                    .netSalary(76500.0).month(1).year(2025).payDate(LocalDate.now().withDayOfMonth(1)).status("PAID").build());

            salaryRepository.save(Salary.builder().employee(e3).basicSalary(85000.0)
                    .allowances(6000.0).deductions(3500.0)
                    .netSalary(87500.0).month(1).year(2025).payDate(LocalDate.now().withDayOfMonth(1)).status("PAID").build());

            // ── 5. Holidays ───────────────────────────────────────────────
            holidayRepository.save(Holiday.builder().name("New Year's Day")
                    .date(LocalDate.of(2025, 1, 1)).type("PUBLIC").description("New Year Celebration").build());
            holidayRepository.save(Holiday.builder().name("Republic Day")
                    .date(LocalDate.of(2025, 1, 26)).type("NATIONAL").description("National Holiday").build());
            holidayRepository.save(Holiday.builder().name("Holi")
                    .date(LocalDate.of(2025, 3, 14)).type("FESTIVAL").description("Festival of Colors").build());
            holidayRepository.save(Holiday.builder().name("Independence Day")
                    .date(LocalDate.of(2025, 8, 15)).type("NATIONAL").description("Independence Day").build());
            holidayRepository.save(Holiday.builder().name("Diwali")
                    .date(LocalDate.of(2025, 10, 20)).type("FESTIVAL").description("Festival of Lights").build());
            holidayRepository.save(Holiday.builder().name("Christmas")
                    .date(LocalDate.of(2025, 12, 25)).type("PUBLIC").description("Christmas Day").build());

            // ── 6. Attendance Records ─────────────────────────────────────
            LocalDate today = LocalDate.now();
            
            // Today's attendance
            attendanceRepository.save(Attendance.builder().employee(e1).date(today)
                    .checkIn(LocalTime.of(9, 30)).checkOut(LocalTime.of(18, 0))
                    .status("PRESENT").build());
            attendanceRepository.save(Attendance.builder().employee(e2).date(today)
                    .checkIn(LocalTime.of(9, 15)).checkOut(LocalTime.of(17, 45))
                    .status("PRESENT").build());
            attendanceRepository.save(Attendance.builder().employee(e3).date(today)
                    .checkIn(LocalTime.of(9, 45)).checkOut(LocalTime.of(18, 30))
                    .status("PRESENT").build());
            attendanceRepository.save(Attendance.builder().employee(e4).date(today)
                    .checkIn(LocalTime.of(10, 0)).checkOut(null)
                    .status("HALF_DAY").build());
            attendanceRepository.save(Attendance.builder().employee(e5).date(today)
                    .status("ABSENT").build());
            
            // Yesterday's attendance
            LocalDate yesterday = today.minusDays(1);
            attendanceRepository.save(Attendance.builder().employee(e1).date(yesterday)
                    .checkIn(LocalTime.of(9, 20)).checkOut(LocalTime.of(17, 50))
                    .status("PRESENT").build());
            attendanceRepository.save(Attendance.builder().employee(e2).date(yesterday)
                    .checkIn(LocalTime.of(9, 0)).checkOut(LocalTime.of(17, 30))
                    .status("PRESENT").build());
            attendanceRepository.save(Attendance.builder().employee(e3).date(yesterday)
                    .checkIn(LocalTime.of(9, 40)).checkOut(LocalTime.of(18, 20))
                    .status("PRESENT").build());
            attendanceRepository.save(Attendance.builder().employee(e4).date(yesterday)
                    .checkIn(LocalTime.of(9, 50)).checkOut(LocalTime.of(17, 40))
                    .status("PRESENT").build());
            attendanceRepository.save(Attendance.builder().employee(e5).date(yesterday)
                    .status("ON_LEAVE").build());

            System.out.println("✅ Database seeded with sample data!");
            System.out.println("   Login credentials:");
            System.out.println("   admin / admin123  → Admin role");
            System.out.println("   hr    / hr123     → HR role");
            System.out.println("   john  / john123   → Employee role");
        };
    }
}
