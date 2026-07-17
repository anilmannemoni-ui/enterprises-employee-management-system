package net.javaguides.springboot.service;

import lombok.RequiredArgsConstructor;
import net.javaguides.springboot.dto.RecruitmentDTO;
import net.javaguides.springboot.exception.ResourceNotFoundException;
import net.javaguides.springboot.model.Department;
import net.javaguides.springboot.model.Recruitment;
import net.javaguides.springboot.repository.DepartmentRepository;
import net.javaguides.springboot.repository.RecruitmentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class RecruitmentService {

    private final RecruitmentRepository recruitmentRepository;
    private final DepartmentRepository departmentRepository;

    public List<RecruitmentDTO> getAll() {
        return recruitmentRepository.findAll().stream().map(RecruitmentDTO::fromEntity).toList();
    }

    @Transactional
    public RecruitmentDTO create(RecruitmentDTO dto) {
        Recruitment r = mapDto(new Recruitment(), dto);
        return RecruitmentDTO.fromEntity(recruitmentRepository.save(r));
    }

    @Transactional
    public RecruitmentDTO update(Long id, RecruitmentDTO dto) {
        Recruitment r = recruitmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Recruitment not found"));
        return RecruitmentDTO.fromEntity(recruitmentRepository.save(mapDto(r, dto)));
    }

    @Transactional
    public void delete(Long id) {
        recruitmentRepository.deleteById(id);
    }

    private Recruitment mapDto(Recruitment r, RecruitmentDTO dto) {
        r.setJobTitle(dto.getJobTitle());
        r.setDescription(dto.getDescription());
        r.setPostedDate(dto.getPostedDate());
        r.setClosingDate(dto.getClosingDate());
        r.setStatus(dto.getStatus() != null ? dto.getStatus() : "OPEN");
        r.setApplicantCount(dto.getApplicantCount() != null ? dto.getApplicantCount() : 0);
        if (dto.getDepartmentId() != null) {
            Department dept = departmentRepository.findById(dto.getDepartmentId())
                    .orElseThrow(() -> new ResourceNotFoundException("Department not found"));
            r.setDepartment(dept);
        }
        return r;
    }
}
