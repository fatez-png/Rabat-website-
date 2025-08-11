import React, { useEffect, useState } from "react";
import { Image, Button, useDisclosure } from "@nextui-org/react";
import "../styling/job.css";
import SuccessStories from './SuccessStories';
import JobOpportunityCards from './JobOpportunityCards';

type JobData = {
  id: number;
  title: string;
  description: string;
  address: string;
  workType: string;
  industry: string;
  salary: string;
  company: string;
};

const JobPage: React.FC = () => {
  useDisclosure();
  const [activeTab, setActiveTab] = useState("all");
  const [jobData, setJobData] = useState<JobData[]>([]);

  useEffect(() => {
    fetchJobData();
  }, []);

  const fetchJobData = async () => {
    try {
      const response = await fetch("http://localhost:8081/api/jobs/all");
      const data = await response.json();
      setJobData(data);
    } catch (error) {
      console.error("Error fetching job data:", error);
    }
  };

  const filterItems = (type: string) => {
    if (type === "all") {
      return jobData;
    }
    return jobData.filter((item) => item.workType.toLowerCase() === type.toLowerCase());
  };

  const filteredJobs = filterItems(activeTab);

  return (
    <div className="page-background" style={{ minHeight: "100vh", padding: "20px" }}>
      {/* Page Content */}
      <div className="page-content">
        <div className="banner-container">
          <Image
            alt="Jobs Banner"
            className="banner-image"
            src="https://d3njjcbhbojbot.cloudfront.net/api/utilities/v1/imageproxy/https://images.ctfassets.net/wp1lcwdav1p1/2uQRrnlUBwOoqlNbcQSpYr/a4fbb0dbc1a6b5ba696410ff091039a8/GettyImages-2170485830.jpg?w=1500&h=680&q=60&fit=fill&f=faces&fm=jpg&fl=progressive&auto=format%2Ccompress&dpr=1&w=1000"
            width="100%"
            height={500}
            style={{ filter: 'brightness(50%)' }} // Smooth black shadow over the image
          />
          <div
            style={{
              position: 'absolute',
              top: '90%',
              left: '50%',
              transform: 'translateX(-50%)',
              color: '#e5ded6',
              zIndex: 1000,
              fontSize: '100px',
              fontWeight: 'bold',// Smooth black shadow
            }}
          >
            JOBS
          </div>
        </div>
        <h1 style={{ textAlign: 'center', marginTop: '350px', marginBottom: '50px', color:"#e5ded6"}}>Success Stories:</h1>
        {/* MustSees Section */}
        <SuccessStories />
        <h1 style={{ textAlign: 'left', marginBottom: '50px', color:"#e5ded6", marginTop:'50px' }}>Job Opportunities:</h1>
        {/* Tabs Section */}
        <div className="tabs" style={{ textAlign: 'center', display: 'flex', justifyContent: 'center', gap: '10px' }}>
          <Button className={`tab ${activeTab === "all" ? "active" : ""}`} onClick={() => setActiveTab("all")} style={{ backgroundColor: "#eb5a4e", color: "#19222b" }}>
            Everything
          </Button>
          <Button className={`tab ${activeTab === "full-time" ? "active" : ""}`} onClick={() => setActiveTab("full-time")} style={{ backgroundColor: "#eb5a4e", color: "#19222b" }}>
            Full-Time
          </Button>
          <Button className={`tab ${activeTab === "part-time" ? "active" : ""}`} onClick={() => setActiveTab("part-time")} style={{ backgroundColor: "#eb5a4e", color: "#19222b" }}>
            Part-Time
          </Button>
          <Button className={`tab ${activeTab === "internships" ? "active" : ""}`} onClick={() => setActiveTab("internships")} style={{ backgroundColor: "#eb5a4e", color: "#19222b" }}>
            Internships
          </Button>
        </div>

        {/* Cards Section */}
        <div style={{ marginTop: '20px' }}>
          <JobOpportunityCards jobData={filteredJobs} />
        </div>
      </div>
    </div>
  );
};

export default JobPage;
