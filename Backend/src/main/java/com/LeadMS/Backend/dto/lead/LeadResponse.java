package com.LeadMS.Backend.dto.lead;

import com.LeadMS.Backend.lead.LeadStatus;
import lombok.*;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class LeadResponse {
    private String id;
    private String name;
    private String email;
    private String phone;
    private LeadStatus status;
}
