package net.javaguides.springboot.controller;

import lombok.RequiredArgsConstructor;
import net.javaguides.springboot.dto.ApiResponse;
import net.javaguides.springboot.dto.LeaveDTO;
import net.javaguides.springboot.security.SecurityUtils;
import net.javaguides.springboot.service.LeaveService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/leaves")
@RequiredArgsConstructor
public class LeaveController {

    private final LeaveService leaveService;

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'EMPLOYEE')")
    public ResponseEntity<ApiResponse<List<LeaveDTO>>> getAll(@RequestParam(required = false) String status) {
        return ResponseEntity.ok(ApiResponse.ok(leaveService.getAll(status)));
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'EMPLOYEE')")
    public ResponseEntity<ApiResponse<LeaveDTO>> apply(@RequestBody LeaveDTO dto) {
        return ResponseEntity.ok(ApiResponse.ok(leaveService.apply(dto)));
    }

    @PatchMapping("/{id}/status")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR')")
    public ResponseEntity<ApiResponse<LeaveDTO>> updateStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> body) {
        String approvedBy = SecurityUtils.getCurrentUser().getUsername();
        return ResponseEntity.ok(ApiResponse.ok(
                leaveService.updateStatus(id, body.get("status"), approvedBy)));
    }
}
