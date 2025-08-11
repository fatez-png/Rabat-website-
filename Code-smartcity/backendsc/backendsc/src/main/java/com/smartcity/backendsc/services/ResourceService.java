package com.smartcity.backendsc.services;

import com.smartcity.backendsc.models.Resource;
import java.util.List;

public interface ResourceService {
    List<Resource> getAllResources();
    Resource getResourceById(int id);
    Resource createResource(Resource resource);
    Resource updateResource(int id, Resource resource);
    void deleteResource(int id);
}
