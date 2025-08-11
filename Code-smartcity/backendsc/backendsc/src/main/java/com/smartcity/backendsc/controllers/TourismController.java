package com.smartcity.backendsc.controllers;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.smartcity.backendsc.models.Tourism;
import com.smartcity.backendsc.services.TourismService;

@RestController
@RequestMapping("/api/tourism")
@CrossOrigin(origins = "http://localhost:5173")
public class TourismController {
    @Autowired
    private TourismService tourismService;

    public TourismController(TourismService tourismService) {
        this.tourismService = tourismService;
    }

    @GetMapping("/all")
    public ResponseEntity<?> getAllTourismSpots() {
        try {
            List<Tourism> spots = tourismService.getAllTourismSpots();
            return ResponseEntity.status(HttpStatus.OK).body(spots);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Error: " + e.getMessage());
        }
    }

    @GetMapping("/byId/{id}")
    public ResponseEntity<?> getTourismSpotById(@PathVariable("id") int id) {
        try {
            Tourism spot = tourismService.getTourismSpotById(id);
            return ResponseEntity.status(HttpStatus.OK).body(spot);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Error: " + e.getMessage());
        }
    }

    @PostMapping("/create")
    public ResponseEntity<?> createTourismSpot(@RequestBody Tourism tourism) {
        try {
            Tourism savedSpot = tourismService.createTourismSpot(tourism);
            return ResponseEntity.status(HttpStatus.CREATED).body(savedSpot);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Error: " + e.getMessage());
        }
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateTourismSpot(@PathVariable("id") int id, @RequestBody Tourism tourism) {
        try {
            Tourism updatedSpot = tourismService.updateTourismSpot(id, tourism);
            return ResponseEntity.status(HttpStatus.OK).body(updatedSpot);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Error: " + e.getMessage());
        }
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteTourismSpot(@PathVariable("id") int id) {
        try {
            tourismService.deleteTourismSpot(id);
            Map<String, Boolean> response = new HashMap<>();
            response.put("deleted", true);
            return ResponseEntity.status(HttpStatus.OK).body(response);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Error: " + e.getMessage());
        }
    }
}
