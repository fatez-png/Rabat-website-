package com.smartcity.backendsc.services;

import com.smartcity.backendsc.models.Tourism;
import java.util.List;

public interface TourismService {
    List<Tourism> getAllTourismSpots();
    Tourism getTourismSpotById(int id);
    Tourism createTourismSpot(Tourism tourism);
    Tourism updateTourismSpot(int id, Tourism tourism);
    void deleteTourismSpot(int id);
}
