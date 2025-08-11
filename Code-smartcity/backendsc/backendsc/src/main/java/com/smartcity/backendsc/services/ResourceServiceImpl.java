package com.smartcity.backendsc.services;

import com.smartcity.backendsc.entities.ResourceEntity;
import com.smartcity.backendsc.models.Resource;
import com.smartcity.backendsc.repositories.JobRepository;
import com.smartcity.backendsc.repositories.ResourceRepository;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ResourceServiceImpl implements ResourceService {

    private ResourceRepository resourceRepository;

    public ResourceServiceImpl(ResourceRepository resourceRepository) {
        this.resourceRepository = resourceRepository;
    }

    @Override
    public List<Resource> getAllResources() {
        List<ResourceEntity> resourceEntities = resourceRepository.findAll();
        return resourceEntities.stream().map(entity -> {
            Resource resource = new Resource();
            BeanUtils.copyProperties(entity, resource);
            return resource;
        }).collect(Collectors.toList());
    }

    @Override
    public Resource getResourceById(int id) {
        ResourceEntity resourceEntity = resourceRepository.findById(id).get();
        Resource resource = new Resource();
        BeanUtils.copyProperties(resourceEntity, resource);
        return resource;
    }

    @Override
    public Resource createResource(Resource resource) {
        ResourceEntity resourceEntity = new ResourceEntity();
        resourceEntity.setName(resource.getName());
        resourceEntity.setDescription(resource.getDescription());
        resourceEntity.setAddress(resource.getAddress());
        resourceEntity.setType(resource.getType());
        resourceEntity.setImageUrl(resource.getImageUrl());
        resourceEntity.setDetails(resource.getDetails());
        resourceEntity.setLatitude(resource.getLatitude());
        resourceEntity.setLongitude(resource.getLongitude());
        resourceRepository.save(resourceEntity);
        return resource;
    }

    @Override
    public Resource updateResource(int id, Resource resource) {
        ResourceEntity resourceEntity = resourceRepository.findById(id).get();
        BeanUtils.copyProperties(resource, resourceEntity);
        resourceRepository.save(resourceEntity);
        return resource;
    }

    @Override
    public void deleteResource(int id) {
        resourceRepository.deleteById(id);
    }
}
