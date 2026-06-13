package com.LeadMS.Backend.chat;

import com.LeadMS.Backend.analytics.AnalyticsService;
import com.LeadMS.Backend.dto.analytics.AnalyticSummaryResponse;
import com.LeadMS.Backend.dto.analytics.StatusCountResponse;
import com.LeadMS.Backend.dto.chat.GroqResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class ChatService {

    @Value("${groq.api.key}")
    private String apiKey;

    @Value("${groq.api.url}")
    private String apiUrl;

    private final RestClient restClient = RestClient.create();

    private final AnalyticsService analyticsService;

    public String ask(String userMessage){
        String analyticsContext  = buildAnalyticsContext();
        String finalPrompt = """
                Analytics Data:

                %s

                Question:

                %s
                """
                .formatted(
                        analyticsContext,
                        userMessage
                );


        Map<String, Object> body = Map.of(
                "model", "llama-3.3-70b-versatile",
                "messages", List.of(
                        Map.of(
                                "role",
                                "system",
                                "content",
                                """
                                You are LeadMS AI.
                
                                You help users with:
                                - Lead Management
                                - Lead Analytics
                                - Lead Conversion
                                - Sales Pipeline Insights
                
                                Keep answers concise and practical.
                
                                If lead information is not provided,
                                clearly say you don't have access to it.
                                """
                        ),
                        Map.of(
                                "role", "user",
                                "content", finalPrompt
                        )
                )
        );
        GroqResponse response =
                restClient.post()
                        .uri(apiUrl)
                        .header(
                                "Authorization",
                                "Bearer " + apiKey
                        )
                        .header(
                                "Content-Type",
                                "application/json"
                        )
                        .body(body)
                        .retrieve()
                        .body(GroqResponse.class);

        if (response == null ||
                response.getChoices() == null ||
                response.getChoices().isEmpty()) {

            throw new RuntimeException(
                    "No response received from Groq"
            );
        }

        return response
                .getChoices()
                .get(0)
                .getMessage()
                .getContent();
    }

    private String buildAnalyticsContext() {

        AnalyticSummaryResponse summary =
                analyticsService.getSummary();

        List<StatusCountResponse> statusCounts =
                analyticsService.getStatusDistribution();

        StringBuilder context = new StringBuilder();

        context.append("Lead Analytics Summary:\n\n");

        context.append("Total Leads: ")
                .append(summary.getTotalLeads())
                .append("\n");

        context.append("New Leads: ")
                .append(summary.getNewLeads())
                .append("\n");

        context.append("Contacted Leads: ")
                .append(summary.getContactedLeads())
                .append("\n");

        context.append("Qualified Leads: ")
                .append(summary.getQualifiedLeads())
                .append("\n");

        context.append("Converted Leads: ")
                .append(summary.getConvertedLeads())
                .append("\n");

        context.append("Lost Leads: ")
                .append(summary.getLostLeads())
                .append("\n");

        context.append("Conversion Rate: ")
                .append(summary.getConversionRate())
                .append("%\n\n");

        context.append("Status Distribution:\n");

        for (StatusCountResponse status : statusCounts) {

            context.append(status.getStatus())
                    .append(": ")
                    .append(status.getCount())
                    .append("\n");
        }

        return context.toString();
    }

}
