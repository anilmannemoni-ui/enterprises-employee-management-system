package net.javaguides.springboot.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import net.javaguides.springboot.model.Holiday;

import java.time.LocalDate;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class HolidayDTO {
    private Long id;
    private String name;
    private LocalDate date;
    private String type;
    private String description;

    public static HolidayDTO fromEntity(Holiday h) {
        return HolidayDTO.builder()
                .id(h.getId())
                .name(h.getName())
                .date(h.getDate())
                .type(h.getType())
                .description(h.getDescription())
                .build();
    }
}
