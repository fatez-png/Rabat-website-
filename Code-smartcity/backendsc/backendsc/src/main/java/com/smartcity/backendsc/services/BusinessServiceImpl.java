package com.smartcity.backendsc.services;

import com.smartcity.backendsc.entities.BusinessEntity;
import com.smartcity.backendsc.models.Business;
import com.smartcity.backendsc.repositories.BusinessRepository;
import com.smartcity.backendsc.repositories.JobRepository;

import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class BusinessServiceImpl implements BusinessService {
    private BusinessRepository businessRepository;

    public BusinessServiceImpl(BusinessRepository businessRepository) {
        this.businessRepository = businessRepository;
    }

    @Override
    public List<Business> getAllBusinesses() {
        List<BusinessEntity> businessEntities = businessRepository.findAll();
        return businessEntities.stream().map(entity -> {
            Business business = new Business();
            BeanUtils.copyProperties(entity, business);
            return business;
        }).collect(Collectors.toList());
    }

    @Override
    public Business getBusinessById(int id) {
        BusinessEntity businessEntity = businessRepository.findById(id).get();
        Business business = new Business();
        BeanUtils.copyProperties(businessEntity, business);
        return business;
    }

    @Override
    public Business createBusiness(Business business) {
        BusinessEntity businessEntity = new BusinessEntity();
        businessEntity.setName(business.getName());
        businessEntity.setDescription(business.getDescription());
        businessEntity.setImageUrl(business.getImageUrl());
        businessEntity.setType(business.getType());
        businessRepository.save(businessEntity);
        return business;
    }

    @Override
    public Business updateBusiness(int id, Business business) {
        BusinessEntity businessEntity = businessRepository.findById(id).get();
        BeanUtils.copyProperties(business, businessEntity);
        businessRepository.save(businessEntity);
        return business;
    }

    @Override
    public void deleteBusiness(int id) {
        businessRepository.deleteById(id);
    }
}
