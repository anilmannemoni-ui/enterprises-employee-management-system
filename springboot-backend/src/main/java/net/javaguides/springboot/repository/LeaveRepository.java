package net.javaguides.springboot.repository;

import net.javaguides.springboot.model.Leave;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LeaveRepository extends JpaRepository<Leave, Long> {
    List<Leave> findByEmployeeIdOrderByCreatedAtDesc(Long employeeId);
    List<Leave> findByStatusOrderByCreatedAtDesc(String status);
    long countByStatus(String status);
}
