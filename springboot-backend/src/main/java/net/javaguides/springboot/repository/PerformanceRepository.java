package net.javaguides.springboot.repository;

import net.javaguides.springboot.model.Performance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PerformanceRepository extends JpaRepository<Performance, Long> {
    List<Performance> findByEmployeeIdOrderByReviewDateDesc(Long employeeId);
}
