package com.LeadMS.Backend.lead;

import com.LeadMS.Backend.dto.lead.LeadRequest;
import com.LeadMS.Backend.dto.lead.LeadResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
@RestController
@RequestMapping("/api/leads")
@RequiredArgsConstructor
public class LeadController {

    private final LeadService leadService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public LeadResponse createLead(@Valid @RequestBody LeadRequest request){
        return leadService.createLead(request);
    }

    @GetMapping
    public List<LeadResponse> getAllLeads(
            @RequestParam(defaultValue = "0")int page,
            @RequestParam(defaultValue = "10")int size
    ){
        return leadService.getAllLeads(page,size);
    }

    @GetMapping("/{id}")
    public LeadResponse getLeadById(@PathVariable String id){
        return leadService.getLeadById(id);
    }

    @PutMapping("/{id}")
    public LeadResponse updateLead(
            @PathVariable String id,
            @Valid @RequestBody LeadRequest request
    ){
        return leadService.updateLead(id,request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteLead(@PathVariable String id){
        leadService.deleteLead(id);
    }

    @PatchMapping("/{id}/status")
    public LeadResponse updateLeadStatus(
            @PathVariable String id,
            @RequestBody LeadStatus status
    ){
        return leadService.convertLead(id,status);
    }

}
