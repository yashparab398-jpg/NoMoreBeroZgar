import useGetAllJobs from '@/hooks/useGetAllJobs'
import React, { useEffect, useState } from 'react'
import Navbar from './shared/Navbar'
import FilterCard from './FilterCard'
import Job from './Job'
import { useSelector } from 'react-redux'
import { motion } from 'framer-motion'

const Jobs = () => {
    useGetAllJobs();
    
    const { allJobs, searchedQuery } = useSelector(store => store.job)
    const [filterJobs, setFilterJobs] = useState([])

    useEffect(() => {

        
        if (!searchedQuery) {
            setFilterJobs(allJobs);
            return;
        }

        let filtered = [...allJobs];

        
        const normalizeSalary = (salary) => {
            if (!salary) return 0;
            return salary < 100000 ? salary * 100000 : salary;
        };

        const query = searchedQuery.trim().toLowerCase();

        
        if (query.includes("lpa")) {

            const numbers = query.match(/\d+/g);

            if (numbers) {
                const min = Number(numbers[0]);
                const max = numbers[1] ? Number(numbers[1]) : null;

                filtered = filtered.filter(job => {
                    const salaryLPA = normalizeSalary(job.salary) / 100000;

                    if (max !== null) {
                        return salaryLPA >= min && salaryLPA <= max;
                    } else {
                        return salaryLPA >= min; // for "10+ LPA"
                    }
                });
            }
        }

        
        else if (["delhi", "bangalore", "hyderabad", "pune", "mumbai"].includes(query)) {
            filtered = filtered.filter(job =>
                (job.location || "").toLowerCase().includes(query)
            );
        }

       
        else {
            filtered = filtered.filter(job => {
                const title = (job.title || "").toLowerCase();

                if (query.includes("frontend")) return title.includes("frontend");
                if (query.includes("backend")) return title.includes("backend");
                if (query.includes("full stack")) return title.includes("full stack");
                if (query.includes("data")) return title.includes("data analyst");
                if (query.includes("devops")) return title.includes("devops");
                if (query.includes("software")) return title.includes("software");

                return false;
            });
        }

        setFilterJobs(filtered);

    }, [allJobs, searchedQuery]);

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-purple-100">
            
            <Navbar />

            <div className='max-w-7xl mx-auto mt-5 px-4'>
                <div className='flex gap-6'>
                    
                    {/* Sidebar */}
                    <div className='w-[22%]'>
                        <FilterCard />
                    </div>

                    {/* Jobs Section */}
                    {
                        filterJobs.length <= 0 ? (
                            <div className='flex-1 flex items-center justify-center text-gray-500 text-lg'>
                                No jobs found 🚫
                            </div>
                        ) : (
                            <div className='flex-1 h-[88vh] overflow-y-auto pb-5'>
                                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                                    {
                                        filterJobs.map((job) => (
                                            <motion.div
                                                key={job._id}
                                                initial={{ opacity: 0, y: 40 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ duration: 0.3 }}
                                            >
                                                <div className="hover:scale-[1.02] transition-transform duration-300">
                                                    <Job job={job} />
                                                </div>
                                            </motion.div>
                                        ))
                                    }
                                </div>
                            </div>
                        )
                    }

                </div>
            </div>
        </div>
    )
}

export default Jobs