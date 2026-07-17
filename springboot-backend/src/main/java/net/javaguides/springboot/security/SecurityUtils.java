package net.javaguides.springboot.security;

import net.javaguides.springboot.model.User;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;

public final class SecurityUtils {

    private SecurityUtils() {}

    public static UserDetailsImpl getCurrentUser() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth != null && auth.getPrincipal() instanceof UserDetailsImpl user) {
            return user;
        }
        throw new IllegalStateException("No authenticated user");
    }

    public static boolean isAdminOrHr() {
        UserDetailsImpl user = getCurrentUser();
        return "ADMIN".equals(user.getRole()) || "HR".equals(user.getRole());
    }
}
