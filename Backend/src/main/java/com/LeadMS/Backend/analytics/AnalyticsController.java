package com.LeadMS.Backend.analytics;

import com.LeadMS.Backend.dto.analytics.AnalyticSummaryResponse;
import com.LeadMS.Backend.dto.analytics.DailyLeadResponse;
import com.LeadMS.Backend.dto.analytics.StatusCountResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import org.springframework.web.bind.annotation.CrossOrigin;

@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/analytics")
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    @GetMapping("/summary")
    public AnalyticSummaryResponse getSummary() {
        return analyticsService.getSummary();
    }

    @GetMapping("/status-distribution")
    public List<StatusCountResponse> getStatusDistribution() {
        return analyticsService.getStatusDistribution();
    }

    @GetMapping("/daily-leads")
    public List<DailyLeadResponse> getDailyLeadTrend(
            @RequestParam(defaultValue = "7") int days) {
        return analyticsService.getDailyLeadTrend(days);
    }

}
