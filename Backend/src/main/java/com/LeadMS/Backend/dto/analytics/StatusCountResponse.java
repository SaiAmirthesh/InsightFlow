package com.LeadMS.Backend.dto.analytics;

import com.LeadMS.Backend.lead.LeadStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class StatusCountResponse {
    private LeadStatus status;
    private long count;
}
