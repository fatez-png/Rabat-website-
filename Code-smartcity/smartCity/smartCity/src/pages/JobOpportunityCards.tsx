import React from 'react';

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

type JobOpportunityCardsProps = {
  jobData: JobData[];
};

const JobOpportunityCards: React.FC<JobOpportunityCardsProps> = ({ jobData }) => {
  return (
    <div style={{ margin: '20px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {jobData.map((job) => (
        <div
          key={job.id}
          style={{
            display: 'flex',
            padding: '20px',
            border: '1px solid #ddd',
            borderRadius: '10px',
            backgroundColor: '#fff',
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
          }}
        >
          <div style={{ flex: 1, marginRight: '20px' }}>
            <h3 style={{ margin: '0 0 10px', fontSize: '20px', color: '#333' }}>{job.title}</h3>
            <p style={{ margin: '0 0 10px', color: '#555' }}>{job.description}</p>
            <p style={{ margin: '0 0 5px', color: '#555' }}>
              <strong>Address:</strong> {job.address} <span style={{ marginLeft: '20px' }}><strong>Work Type:</strong> {job.workType}</span>
            </p>
            <p style={{ margin: '0 0 5px', color: '#555' }}>
              <strong>Industry:</strong> {job.industry} <span style={{ marginLeft: '20px' }}><strong>Salary:</strong> {job.salary}</span>
            </p>
            <p style={{ margin: '0 0 5px', color: '#555' }}>
              <strong>Company:</strong> {job.company}
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <button
              style={{
                padding: '10px 20px',
                backgroundColor: '#eb5a4e',
                color: '#fff',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                fontSize: '16px',
                fontWeight: 'bold',
                height: '100%',
                width: '150px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
              }}
              onClick={() => alert(`Redirecting to ${job.title}`)}
            >
              Direct to Opportunity
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default JobOpportunityCards;
