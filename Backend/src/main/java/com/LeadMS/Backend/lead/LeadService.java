package com.LeadMS.Backend.lead;

import com.LeadMS.Backend.auth.CurrentUserService;
import com.LeadMS.Backend.dto.lead.LeadRequest;
import com.LeadMS.Backend.dto.lead.LeadResponse;
import com.LeadMS.Backend.exception.LeadAccessDeniedException;
import com.LeadMS.Backend.exception.LeadNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.data.domain.Pageable;
import java.time.LocalDateTime;
import java.util.List;

@RequiredArgsConstructor
@Service
public class LeadService {

    private final LeadRepository leadRepository;
    private final CurrentUserService currentUserService;

    private Lead getLeadForCurrentUser(String id) {
        Lead lead = leadRepository.findById(id)
                .orElseThrow(() -> new LeadNotFoundException(
                        "Lead not found with id: " + id));

        String currentUserId = currentUserService.getCurrentUserId();
        if (!currentUserId.equals(lead.getUserId())) {
            throw new LeadAccessDeniedException("You do not have access to this lead");
        }

        return lead;
    }

    public LeadResponse mapToResponse(Lead lead) {
        return LeadResponse.builder()
                .id(lead.getId())
                .name(lead.getName())
                .email(lead.getEmail())
                .phone(lead.getPhone())
                .status(lead.getStatus())
                .build();
    }

    public LeadResponse createLead(LeadRequest request) {
        String currentUserId = currentUserService.getCurrentUserId();

        Lead lead = new Lead();

        lead.setUserId(currentUserId);
        lead.setName(request.getName());
        lead.setEmail(request.getEmail());
        lead.setPhone(request.getPhone());

        lead.setStatus(LeadStatus.NEW);

        lead.setCreatedAt(LocalDateTime.now());
        lead.setUpdatedAt(LocalDateTime.now());

        Lead savedLead = leadRepository.save(lead);

        return mapToResponse(savedLead);
    }

    public LeadResponse getLeadById(String id) {
        return mapToResponse(getLeadForCurrentUser(id));
    }

    public LeadResponse updateLead(String id, LeadRequest request){
        Lead lead = getLeadForCurrentUser(id);
        lead.setName(request.getName());
        lead.setEmail(request.getEmail());
        lead.setPhone(request.getPhone());

        Lead saved = leadRepository.save(lead);
        return mapToResponse(saved);
    }

    public void deleteLead(String id){
        Lead lead = getLeadForCurrentUser(id);
        leadRepository.delete(lead);
    }

    public List<LeadResponse> getAllLeads(int page,int size) {
        String currentUserId = currentUserService.getCurrentUserId();
        Pageable pageable = PageRequest.of(page,size);
        return leadRepository.findByUserId(currentUserId, pageable).stream()
                .map(this::mapToResponse)
                .toList();
    }

    public LeadResponse convertLead(String id,LeadStatus status){
        Lead lead = getLeadForCurrentUser(id);
        lead.setStatus(status);
        lead.setUpdatedAt(LocalDateTime.now());
        leadRepository.save(lead);
        return mapToResponse(lead);
    }
}
