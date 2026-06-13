package com.LeadMS.Backend.lead;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.util.List;

import java.time.LocalDateTime;

@Data
@Document(collection = "leads")
public class Lead {
    @Id
    private String id;
    private String userId;
    private String name;
    private String email;
    private String phone;
    private LeadStatus status;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
