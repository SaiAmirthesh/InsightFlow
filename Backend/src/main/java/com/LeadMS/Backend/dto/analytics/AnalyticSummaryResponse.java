package com.LeadMS.Backend.dto.analytics;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class AnalyticSummaryResponse {
    private long totalLeads;

    private long newLeads;

    private long contactedLeads;

    private long qualifiedLeads;

    private long convertedLeads;

    private long lostLeads;

    private double conversionRate;
}
