package net.javaguides.springboot.service;

import lombok.RequiredArgsConstructor;
import net.javaguides.springboot.dto.NotificationDTO;
import net.javaguides.springboot.exception.ResourceNotFoundException;
import net.javaguides.springboot.model.Notification;
import net.javaguides.springboot.repository.NotificationRepository;
import net.javaguides.springboot.security.SecurityUtils;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class NotificationService {

    private final NotificationRepository notificationRepository;

    public List<NotificationDTO> getMyNotifications() {
        Long userId = SecurityUtils.getCurrentUser().getId();
        return notificationRepository.findByRecipientIdOrderByCreatedAtDesc(userId)
                .stream().map(NotificationDTO::fromEntity).toList();
    }

    public long getUnreadCount() {
        return notificationRepository.countByRecipientIdAndIsReadFalse(
                SecurityUtils.getCurrentUser().getId());
    }

    @Transactional
    public NotificationDTO markRead(Long id) {
        Notification n = notificationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Notification not found"));
        n.setIsRead(true);
        return NotificationDTO.fromEntity(notificationRepository.save(n));
    }

    @Transactional
    public void markAllRead() {
        Long userId = SecurityUtils.getCurrentUser().getId();
        notificationRepository.findByRecipientIdOrderByCreatedAtDesc(userId)
                .forEach(n -> {
                    n.setIsRead(true);
                    notificationRepository.save(n);
                });
    }
}
