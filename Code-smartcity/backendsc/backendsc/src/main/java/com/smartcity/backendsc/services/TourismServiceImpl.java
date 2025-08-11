package com.smartcity.backendsc.services;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;

import com.smartcity.backendsc.entities.TourismEntity;
import com.smartcity.backendsc.models.Tourism;
import com.smartcity.backendsc.repositories.TourismRepository;

@Service
public class TourismServiceImpl implements TourismService {

    private TourismRepository tourismRepository;

    public TourismServiceImpl(TourismRepository tourismRepository) {
        this.tourismRepository = tourismRepository;
    }

    @Override
    public List<Tourism> getAllTourismSpots() {
        List<TourismEntity> tourismEntities = tourismRepository.findAll();
        List<Tourism> tourisms = tourismEntities.stream().map(tourismEntity -> {
            Tourism tourism = new Tourism();
            BeanUtils.copyProperties(tourismEntity, tourism);
            return tourism;
        }).collect(Collectors.toList());
        return tourisms;
    }

    @Override
    public Tourism getTourismSpotById(int id) {
        TourismEntity tourismEntity = tourismRepository.findById(id).get();
        Tourism tourism = new Tourism();
        BeanUtils.copyProperties(tourismEntity, tourism);
        return tourism;
    }

    @Override
    public Tourism createTourismSpot(Tourism tourism) {
        TourismEntity tourismEntity = new TourismEntity();
        tourismEntity.setName(tourism.getName());
        tourismEntity.setDescription(tourism.getDescription());
        tourismEntity.setAddress(tourism.getAddress());
        tourismEntity.setType(tourism.getType());
        tourismEntity.setImageUrl(tourism.getImageUrl());
        tourismEntity.setLatitude(tourism.getLatitude());
        tourismEntity.setLongitude(tourism.getLongitude());
        tourismRepository.save(tourismEntity);
        return tourism;
    }

    @Override
    public Tourism updateTourismSpot(int id, Tourism tourism) {
        TourismEntity tourismEntity = tourismRepository.findById(id).get();
        BeanUtils.copyProperties(tourism, tourismEntity);
        tourismRepository.save(tourismEntity);
        return tourism;
    }

    @Override
    public void deleteTourismSpot(int id) {
        tourismRepository.deleteById(id);
    }
}
