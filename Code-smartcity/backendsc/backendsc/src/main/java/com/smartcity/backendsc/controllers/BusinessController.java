package com.smartcity.backendsc.controllers;

import com.smartcity.backendsc.models.Business;
import com.smartcity.backendsc.services.BusinessService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/businesses")
@CrossOrigin(origins = "http://localhost:3000")
public class BusinessController {
    @Autowired
    private BusinessService businessService;

    @GetMapping("/all")
    public ResponseEntity<?> getAllBusinesses() {
        try {
            List<Business> businesses = businessService.getAllBusinesses();
            return ResponseEntity.ok(businesses);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Error: " + e.getMessage());
        }
    }

    @GetMapping("/byId/{id}")
    public ResponseEntity<?> getBusinessById(@PathVariable("id") int id) {
        try {
            Business business = businessService.getBusinessById(id);
            return ResponseEntity.ok(business);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Error: " + e.getMessage());
        }
    }

    @PostMapping("/create")
    public ResponseEntity<?> createBusiness(@RequestBody Business business) {
        try {
            Business savedBusiness = businessService.createBusiness(business);
            return ResponseEntity.status(HttpStatus.CREATED).body(savedBusiness);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Error: " + e.getMessage());
        }
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateBusiness(@PathVariable("id") int id, @RequestBody Business business) {
        try {
            Business updatedBusiness = businessService.updateBusiness(id, business);
            return ResponseEntity.ok(updatedBusiness);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Error: " + e.getMessage());
        }
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteBusiness(@PathVariable("id") int id) {
        try {
            businessService.deleteBusiness(id);
            Map<String, Boolean> response = new HashMap<>();
            response.put("deleted", true);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Error: " + e.getMessage());
        }
    }
}
