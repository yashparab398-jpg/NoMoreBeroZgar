import mongoose from "mongoose";
import dotenv from "dotenv";
import { Job } from "./models/job.model.js";

dotenv.config();

const companyId = new mongoose.Types.ObjectId();
const userId = new mongoose.Types.ObjectId();

const now = Date.now();

const jobs = [
  {
    title: "Frontend Developer at TCS",
    description: "Build responsive UI using React.",
    requirements: ["React", "JavaScript"],
    salary: 600000,
    experienceLevel: 2,
    location: "Pune",
    jobType: "Full-time",
    position: 2,
    company: companyId,
    companyName: "TCS",
    companyLogo: "https://logo.clearbit.com/tcs.com",
    created_by: userId,
    createdAt: new Date(now - 1 * 86400000)
  },
  {
    title: "Backend Developer at Infosys",
    description: "Develop APIs using Node.js.",
    requirements: ["Node.js", "MongoDB"],
    salary: 800000,
    experienceLevel: 3,
    location: "Bangalore",
    jobType: "Full-time",
    position: 3,
    company: companyId,
    companyName: "Infosys",
    companyLogo: "https://logo.clearbit.com/infosys.com",
    created_by: userId,
    createdAt: new Date(now - 2 * 86400000)
  },
  {
    title: "Full Stack Developer at Wipro",
    description: "Work on MERN stack apps.",
    requirements: ["React", "Node"],
    salary: 900000,
    experienceLevel: 2,
    location: "Mumbai",
    jobType: "Full-time",
    position: 2,
    company: companyId,
    companyName: "Wipro",
    companyLogo: "https://logo.clearbit.com/wipro.com",
    created_by: userId,
    createdAt: new Date(now - 3 * 86400000)
  },

  
  ...Array.from({ length: 47 }, (_, i) => {
    const companies = ["Google","Amazon","Microsoft","Flipkart","Zoho","Capgemini","Accenture","IBM"];
    const company = companies[i % companies.length];

    const jobType = i % 6 === 0 ? "Internship" : "Full-time";

    
    const experienceLevel = jobType === "Internship" ? 0 : ((i % 10) + 1);

    
    const salary = jobType === "Internship"
      ? 200000 + i * 5000   // stipend
      : 400000 + experienceLevel * 150000;

    return {
      title: `${jobType === "Internship" ? "Intern" : "Software Engineer"} ${i + 1} at ${company}`,
      description: jobType === "Internship"
        ? "Assist in development tasks and learn industry practices."
        : "Work on enterprise applications and scalable systems.",
      requirements: jobType === "Internship"
        ? ["HTML", "CSS", "Basic JS"]
        : ["Java", "Spring Boot"],

      salary,
      experienceLevel,
      location: ["Pune","Mumbai","Delhi","Chennai","Bangalore"][i % 5],
      jobType,
      position: (i % 3) + 1,
      company: companyId,
      companyName: company,
      companyLogo: `https://logo.clearbit.com/${company.toLowerCase()}.com`,
      created_by: userId,
      createdAt: new Date(now - (i + 1) * 86400000)
    };
  })
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Job.deleteMany();

    await Job.insertMany(jobs);

    console.log("✅ 50 realistic jobs inserted successfully");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedDB();