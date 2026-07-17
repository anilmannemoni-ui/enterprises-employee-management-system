package net.javaguides.springboot.controller;

import lombok.RequiredArgsConstructor;
import net.javaguides.springboot.dto.ApiResponse;
import net.javaguides.springboot.dto.UserDTO;
import net.javaguides.springboot.model.ERole;
import net.javaguides.springboot.service.DashboardService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/roles")
@RequiredArgsConstructor
public class RoleController {

    private final DashboardService dashboardService;

    @GetMapping("/users")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<UserDTO>>> getAllUsers() {
        return ResponseEntity.ok(ApiResponse.ok(dashboardService.getAllUsers()));
    }

    @PutMapping("/users/{userId}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<UserDTO>> assignRole(
            @PathVariable Long userId,
            @RequestBody Map<String, String> body) {
        ERole role = ERole.valueOf(body.get("role"));
        return ResponseEntity.ok(ApiResponse.ok(dashboardService.assignRole(userId, role)));
    }
}
