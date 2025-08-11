package com.smartcity.backendsc.services;

import com.smartcity.backendsc.models.Business;
import java.util.List;

public interface BusinessService {
    List<Business> getAllBusinesses();
    Business getBusinessById(int id);
    Business createBusiness(Business business);
    Business updateBusiness(int id, Business business);
    void deleteBusiness(int id);
}
