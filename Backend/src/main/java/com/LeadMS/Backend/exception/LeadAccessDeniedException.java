package com.LeadMS.Backend.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

@ResponseStatus(HttpStatus.FORBIDDEN)
public class LeadAccessDeniedException extends RuntimeException {
    public LeadAccessDeniedException(String message) {
        super(message);
    }
}
