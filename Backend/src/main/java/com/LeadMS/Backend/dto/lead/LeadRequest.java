package com.LeadMS.Backend.dto.lead;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;


@Data
public class LeadRequest {
    @NotBlank(message = "Name is Required")
    private String name;

    @Email(message = "Invalid email")
    private String email;

    @NotBlank(message="Phone is required")
    private String phone;
}
