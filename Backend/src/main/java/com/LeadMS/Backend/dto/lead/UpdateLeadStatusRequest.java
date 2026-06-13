package com.LeadMS.Backend.dto.lead;

import com.LeadMS.Backend.lead.LeadStatus;
import jakarta.validation.constraints.NotNull;

public class UpdateLeadStatusRequest {
    @NotNull
    private LeadStatus status;
}
