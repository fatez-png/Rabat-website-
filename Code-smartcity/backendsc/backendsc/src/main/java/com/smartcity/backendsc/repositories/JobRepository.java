package com.smartcity.backendsc.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.smartcity.backendsc.entities.JobEntity;

@Repository
public interface JobRepository extends JpaRepository<JobEntity, Integer> {
}
