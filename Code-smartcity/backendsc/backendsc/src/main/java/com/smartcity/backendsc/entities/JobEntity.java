package com.smartcity.backendsc.entities;

import jakarta.persistence.*;

@Entity
@Table(name = "jobs")
public class JobEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false)
    private String description;

    @Column(nullable = false)
    private String address;

    @Column(name = "work_type", nullable = false)
    private String workType;

    @Column(nullable = false)
    private String industry;

    @Column(nullable = false)
    private String salary;

    @Column(nullable = false)
    private String company;

    // Constructor, getters and setters
    public JobEntity() {
    }

    public JobEntity(int id, String title, String description, String address, String workType, String industry,
            String salary, String company) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.address = address;
        this.workType = workType;
        this.industry = industry;
        this.salary = salary;
        this.company = company;
    }

    // Add getters and setters for all fields
    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public String getWorkType() {
        return workType;
    }

    public void setWorkType(String workType) {
        this.workType = workType;
    }

    public String getIndustry() {
        return industry;
    }

    public void setIndustry(String industry) {
        this.industry = industry;
    }

    public String getSalary() {
        return salary;
    }

    public void setSalary(String salary) {
        this.salary = salary;
    }

    public String getCompany() {
        return company;
    }

    public void setCompany(String company) {
        this.company = company;
    }

    // ...existing getters and setters as in Job model...
}
