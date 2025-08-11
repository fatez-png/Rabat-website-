package com.smartcity.backendsc.services;

import com.smartcity.backendsc.models.Job;
import java.util.List;

public interface JobService {
    List<Job> getAllJobs();
    Job getJobById(int id);
    Job createJob(Job job);
    Job updateJob(int id, Job job);
    void deleteJob(int id);
}
