package com.LeadMS.Backend.auth;

import java.security.Principal;

public record AuthenticatedUser(String userId, String username) implements Principal {
    @Override
    public String getName() {
        return username;
    }
}
