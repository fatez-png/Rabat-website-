package com.smartcity.backendsc.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.smartcity.backendsc.entities.TourismEntity;

@Repository
public interface TourismRepository extends JpaRepository<TourismEntity, Integer> {
}
