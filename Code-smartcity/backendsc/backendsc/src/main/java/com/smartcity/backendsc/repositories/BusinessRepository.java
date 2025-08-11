package com.smartcity.backendsc.repositories;

import com.smartcity.backendsc.entities.BusinessEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface BusinessRepository extends JpaRepository<BusinessEntity, Integer> {
}
