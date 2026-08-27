import React, { useEffect, useState } from 'react'
import Navbar from './shared/Navbar'
import Job from './Job'
import { useDispatch, useSelector } from 'react-redux'
import { setSearchedQuery } from '@/redux/jobSlice'
import useGetAllJobs from '@/hooks/useGetAllJobs'
import { useSearchParams } from 'react-router-dom'

const Browse = () => {
    const dispatch = useDispatch();
    const { allJobs, searchedQuery } = useSelector(store => store.job);

    const [filteredJobs, setFilteredJobs] = useState([]);

    const [searchParams] = useSearchParams();
    const keyword = searchParams.get("keyword");

    
    useEffect(() => {
        dispatch(setSearchedQuery(keyword || ""));
    }, [keyword]);

    
    useGetAllJobs();

    
    useEffect(() => {
        if (!searchedQuery) {
            setFilteredJobs(allJobs);
            return;
        }

        const query = searchedQuery.toLowerCase();

        const filtered = allJobs.filter((job) => {
            const title = (job.title || "").toLowerCase();
            const description = (job.description || "").toLowerCase();
            const location = (job.location || "").toLowerCase();

            return (
                title.includes(query) ||
                description.includes(query) ||
                location.includes(query)
            );
        });

        setFilteredJobs(filtered);
    }, [allJobs, searchedQuery]);

    return (
        <div>
            <Navbar />
            <div className='max-w-7xl mx-auto my-10'>
                <h1 className='font-bold text-xl my-10'>
                    Search Results ({filteredJobs.length})
                </h1>

                <div className='grid grid-cols-3 gap-4'>
                    {filteredJobs.map((job) => (
                        <Job key={job._id} job={job} />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Browse