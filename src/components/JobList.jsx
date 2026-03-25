import JobCard from "./JobCard";
import jobs from "./jobs.json"; 

const JobList = () => {
  return (
    <div className="job-list">
      {jobs.map((job) => (
        <JobCard
          key={job.id}
          title={job.title}
          company={job.company}
          experience={job.experience}
          salary={job.salary}
        />
      ))}
    </div>
  );
};

export default JobList;