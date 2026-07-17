package net.javaguides.springboot.service;

import lombok.RequiredArgsConstructor;
import net.javaguides.springboot.dto.HolidayDTO;
import net.javaguides.springboot.exception.ResourceNotFoundException;
import net.javaguides.springboot.model.Holiday;
import net.javaguides.springboot.repository.HolidayRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class HolidayService {

    private final HolidayRepository holidayRepository;

    public List<HolidayDTO> getAll() {
        return holidayRepository.findAll().stream().map(HolidayDTO::fromEntity).toList();
    }

    public List<HolidayDTO> getUpcoming() {
        return holidayRepository.findByDateGreaterThanEqualOrderByDateAsc(LocalDate.now())
                .stream().map(HolidayDTO::fromEntity).toList();
    }

    @Transactional
    public HolidayDTO create(HolidayDTO dto) {
        Holiday h = Holiday.builder()
                .name(dto.getName())
                .date(dto.getDate())
                .type(dto.getType())
                .description(dto.getDescription())
                .build();
        return HolidayDTO.fromEntity(holidayRepository.save(h));
    }

    @Transactional
    public HolidayDTO update(Long id, HolidayDTO dto) {
        Holiday h = holidayRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Holiday not found"));
        h.setName(dto.getName());
        h.setDate(dto.getDate());
        h.setType(dto.getType());
        h.setDescription(dto.getDescription());
        return HolidayDTO.fromEntity(holidayRepository.save(h));
    }

    @Transactional
    public void delete(Long id) {
        holidayRepository.deleteById(id);
    }
}
