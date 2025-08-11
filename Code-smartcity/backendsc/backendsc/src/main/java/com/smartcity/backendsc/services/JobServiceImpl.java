package com.smartcity.backendsc.services;

import com.smartcity.backendsc.entities.JobEntity;
import com.smartcity.backendsc.models.Job;
import com.smartcity.backendsc.repositories.JobRepository;
import com.smartcity.backendsc.repositories.UserRepository;

import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class JobServiceImpl implements JobService {
    private JobRepository jobRepository;

    public JobServiceImpl(JobRepository jobRepository) {
        this.jobRepository = jobRepository;
    }

    @Override
    public List<Job> getAllJobs() {
        List<JobEntity> jobEntities = jobRepository.findAll();
        return jobEntities.stream().map(entity -> {
            Job job = new Job();
            BeanUtils.copyProperties(entity, job);
            return job;
        }).collect(Collectors.toList());
    }

    @Override
    public Job getJobById(int id) {
        JobEntity jobEntity = jobRepository.findById(id).get();
        Job job = new Job();
        BeanUtils.copyProperties(jobEntity, job);
        return job;
    }

    @Override
    public Job createJob(Job job) {
        JobEntity jobEntity = new JobEntity();
        jobEntity.setTitle(job.getTitle());
        jobEntity.setDescription(job.getDescription());
        jobEntity.setAddress(job.getAddress());
        jobEntity.setWorkType(job.getWorkType());
        jobEntity.setIndustry(job.getIndustry());
        jobEntity.setSalary(job.getSalary());
        jobEntity.setCompany(job.getCompany());
        jobRepository.save(jobEntity);
        return job;
    }

    @Override
    public Job updateJob(int id, Job job) {
        JobEntity jobEntity = jobRepository.findById(id).get();
        BeanUtils.copyProperties(job, jobEntity);
        jobRepository.save(jobEntity);
        return job;
    }

    @Override
    public void deleteJob(int id) {
        jobRepository.deleteById(id);
    }
}
