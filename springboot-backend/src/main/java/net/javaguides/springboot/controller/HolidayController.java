package net.javaguides.springboot.controller;

import lombok.RequiredArgsConstructor;
import net.javaguides.springboot.dto.ApiResponse;
import net.javaguides.springboot.dto.HolidayDTO;
import net.javaguides.springboot.service.HolidayService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/holidays")
@RequiredArgsConstructor
public class HolidayController {

    private final HolidayService holidayService;

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'EMPLOYEE')")
    public ResponseEntity<ApiResponse<List<HolidayDTO>>> getAll() {
        return ResponseEntity.ok(ApiResponse.ok(holidayService.getAll()));
    }

    @GetMapping("/upcoming")
    @PreAuthorize("hasAnyRole('ADMIN', 'HR', 'EMPLOYEE')")
    public ResponseEntity<ApiResponse<List<HolidayDTO>>> getUpcoming() {
        return ResponseEntity.ok(ApiResponse.ok(holidayService.getUpcoming()));
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<HolidayDTO>> create(@RequestBody HolidayDTO dto) {
        return ResponseEntity.ok(ApiResponse.ok(holidayService.create(dto)));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<HolidayDTO>> update(@PathVariable Long id, @RequestBody HolidayDTO dto) {
        return ResponseEntity.ok(ApiResponse.ok(holidayService.update(id, dto)));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        holidayService.delete(id);
        return ResponseEntity.ok(ApiResponse.ok("Deleted", null));
    }
}
