package net.javaguides.springboot.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import net.javaguides.springboot.model.ERole;
import net.javaguides.springboot.model.User;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserDTO {
    private Long id;
    private String username;
    private String email;
    private ERole role;
    private Long employeeId;
    private String employeeName;

    public static UserDTO fromEntity(User u) {
        return UserDTO.builder()
                .id(u.getId())
                .username(u.getUsername())
                .email(u.getEmail())
                .role(u.getRole())
                .employeeId(u.getEmployee() != null ? u.getEmployee().getId() : null)
                .employeeName(u.getEmployee() != null
                        ? u.getEmployee().getFirstName() + " " + u.getEmployee().getLastName()
                        : null)
                .build();
    }
}
