package com.LeadMS.Backend.analytics;

import com.LeadMS.Backend.dto.analytics.AnalyticSummaryResponse;
import com.LeadMS.Backend.dto.analytics.DailyLeadResponse;
import com.LeadMS.Backend.dto.analytics.StatusCountResponse;
import com.LeadMS.Backend.lead.Lead;
import com.LeadMS.Backend.lead.LeadStatus;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Sort;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.aggregation.Aggregation;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class AnalyticsService {
    private final MongoTemplate mongoTemplate;
    private final SecurityUtils securityUtils;

    public AnalyticSummaryResponse getSummary() {
        String userId = securityUtils.getCurrentUserId();

        long totalLeads = countByUser(userId, null);
        long newLeads = countByUser(userId, LeadStatus.NEW);
        long contactedLeads = countByUser(userId, LeadStatus.CONTACTED);
        long qualifiedLeads = countByUser(userId, LeadStatus.QUALIFIED);
        long convertedLeads = countByUser(userId, LeadStatus.CONVERTED);
        long lostLeads = countByUser(userId, LeadStatus.LOST);

        double conversionRate = totalLeads == 0 ? 0 : ((double) convertedLeads / totalLeads) * 100;

        return AnalyticSummaryResponse.builder()
                .totalLeads(totalLeads)
                .newLeads(newLeads)
                .contactedLeads(contactedLeads)
                .qualifiedLeads(qualifiedLeads)
                .convertedLeads(convertedLeads)
                .lostLeads(lostLeads)
                .conversionRate(conversionRate)
                .build();
    }

    public List<StatusCountResponse> getStatusDistribution() {
        String userId = securityUtils.getCurrentUserId();

        Aggregation aggregation = Aggregation.newAggregation(
                Aggregation.match(Criteria.where("userId").is(userId)),
                Aggregation.group("status").count().as("count"),
                Aggregation.project()
                        .and("_id").as("status")
                        .and("count").as("count"),
                Aggregation.sort(Sort.Direction.ASC, "status")
        );

        return mongoTemplate.aggregate(aggregation, "leads", StatusCountResponse.class)
                .getMappedResults();
    }

    public List<DailyLeadResponse> getDailyLeadTrend(int days) {
        String userId = securityUtils.getCurrentUserId();
        int safeDays = Math.max(days, 1);
        LocalDate startDate = LocalDate.now().minusDays(safeDays - 1L);
        LocalDateTime startDateTime = startDate.atStartOfDay();

        Query query = Query.query(
                Criteria.where("userId")
                        .is(userId)
                        .and("createdAt")
                        .gte(startDateTime)
        ).with(Sort.by(Sort.Direction.ASC, "createdAt"));

        List<Lead> leads = mongoTemplate.find(query, Lead.class);

        Map<String, Long> countsByDate = new LinkedHashMap<>();
        for (int i = 0; i < safeDays; i++) {
            countsByDate.put(startDate.plusDays(i).toString(), 0L);
        }

        for (Lead lead : leads) {
            if (lead.getCreatedAt() == null) {
                continue;
            }
            String dateKey = lead.getCreatedAt()
                    .atZone(ZoneId.systemDefault())
                    .toLocalDate()
                    .toString();
            countsByDate.computeIfPresent(dateKey, (key, count) -> count + 1);
        }

        return countsByDate.entrySet().stream()
                .map(entry -> DailyLeadResponse.builder()
                        .date(entry.getKey())
                        .count(entry.getValue())
                        .build())
                .toList();
    }

    private long countByUser(String userId, LeadStatus status) {
        Criteria criteria = Criteria.where("userId").is(userId);
        if (status != null) {
            criteria = criteria.and("status").is(status);
        }

        return mongoTemplate.count(Query.query(criteria), Lead.class);
    }
}
