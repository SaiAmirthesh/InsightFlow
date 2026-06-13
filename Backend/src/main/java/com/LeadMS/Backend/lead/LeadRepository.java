package com.LeadMS.Backend.lead;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.Optional;

public interface LeadRepository extends MongoRepository<Lead,String> {
    Page<Lead> findByUserId(String userId, Pageable pageable);
}
