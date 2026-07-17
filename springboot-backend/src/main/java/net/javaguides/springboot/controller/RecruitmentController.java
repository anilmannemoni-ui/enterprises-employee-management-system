package net.javaguides.springboot.controller;

import lombok.RequiredArgsConstructor;
import net.javaguides.springboot.dto.ApiResponse;
import net.javaguides.springboot.dto.RecruitmentDTO;
import net.javaguides.springboot.service.RecruitmentService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/recruitments")
@RequiredArgsConstructor
public class RecruitmentController {

    private final RecruitmentService recruitmentService;

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    public ResponseEntity<ApiResponse<List<RecruitmentDTO>>> getAll() {
        return ResponseEntity.ok(ApiResponse.ok(recruitmentService.getAll()));
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    public ResponseEntity<ApiResponse<RecruitmentDTO>> create(@RequestBody RecruitmentDTO dto) {
        return ResponseEntity.ok(ApiResponse.ok(recruitmentService.create(dto)));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    public ResponseEntity<ApiResponse<RecruitmentDTO>> update(@PathVariable Long id, @RequestBody RecruitmentDTO dto) {
        return ResponseEntity.ok(ApiResponse.ok(recruitmentService.update(id, dto)));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        recruitmentService.delete(id);
        return ResponseEntity.ok(ApiResponse.ok("Deleted", null));
    }
}
