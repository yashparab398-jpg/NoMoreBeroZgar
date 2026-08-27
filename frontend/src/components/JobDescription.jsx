import React, { useEffect, useState } from 'react'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import { APPLICATION_API_END_POINT, JOB_API_END_POINT } from '@/utils/constant'
import { useSelector } from 'react-redux'
import { toast } from 'sonner'

const JobDescription = () => {
    const { id } = useParams()
    const { user } = useSelector(store => store.auth)

    const [job, setJob] = useState(null)
    const [isApplied, setIsApplied] = useState(false)

    
    const getCompanyInitials = (name) => {
        if (!name) return "CO";
        return name.split(" ").map(word => word[0]).join("").slice(0,2).toUpperCase();
    };

    const getGradient = (name) => {
        const colors = [
            "from-indigo-500 to-purple-600",
            "from-blue-500 to-cyan-500",
            "from-pink-500 to-rose-500",
            "from-green-500 to-emerald-500",
            "from-orange-500 to-red-500"
        ];
        const index = name ? name.length % colors.length : 0;
        return colors[index];
    };

    const formatSalary = (salary) => {
        if (!salary) return "0"
        return salary >= 100000
            ? (salary / 100000).toFixed(1)
            : salary
    }

    const checkApplied = (applications) => {
        if (!applications || !user?._id) return false
        return applications.some(app => 
            app.applicant?.toString() === user._id.toString()
        )
    }

    const applyJobHandler = async () => {
        try {
            const res = await axios.get(
                `${APPLICATION_API_END_POINT}/apply/${id}`,
                { withCredentials: true }
            )

            if (res.data.success) {
                setIsApplied(true)
                setJob(prev => ({
                    ...prev,
                    applications: [...(prev.applications || []), { applicant: user._id }]
                }))
                toast.success(res.data.message)
            }
        } catch (error) {
            if (error.response?.data?.message === "You have already applied") {
                setIsApplied(true)
            }
            toast.error(error.response?.data?.message || "Error applying")
        }
    }

    useEffect(() => {
        const fetchJob = async () => {
            try {
                const res = await axios.get(
                    `${JOB_API_END_POINT}/get/${id}`,
                    { withCredentials: true }
                )

                if (res.data.success) {
                    setJob(res.data.job)
                    setIsApplied(checkApplied(res.data.job.applications))
                }
            } catch (error) {
                console.log(error)
            }
        }

        if (id) fetchJob()
    }, [id, user])

    if (!job) {
        return <p className="text-center mt-10 text-gray-500">Loading...</p>
    }

    return (
        <div className='max-w-7xl mx-auto my-10 px-4'>
            
            {/* Header */}
            <div className='flex items-center justify-between'>
                
                <div className="flex items-center gap-4">
                    <div className={`h-14 w-14 flex items-center justify-center rounded-xl bg-gradient-to-br ${getGradient(job?.companyName)} text-white font-bold text-lg shadow-md`}>
                        {getCompanyInitials(job?.companyName)}
                    </div>

                    <div>
                        <h1 className='font-bold text-2xl'>
                            {job.title}
                        </h1>
                        <p className='text-gray-500'>{job.companyName}</p>

                        <div className='flex gap-3 mt-2 flex-wrap'>
                            <Badge>{job.position} Positions</Badge>
                            <Badge>{job.experienceLevel === 0 ? "Fresher" : `${job.experienceLevel} Years Exp`}</Badge>
                            <Badge>{job.jobType}</Badge>
                            <Badge>₹{formatSalary(job.salary)} LPA</Badge>
                        </div>
                    </div>
                </div>

                <Button
                    onClick={isApplied ? null : applyJobHandler}
                    disabled={isApplied}
                    className={`rounded-lg px-6 ${
                        isApplied 
                        ? 'bg-gray-500' 
                        : 'bg-gradient-to-r from-indigo-500 to-purple-600'
                    }`}
                >
                    {isApplied ? 'Already Applied' : 'Apply Now'}
                </Button>
            </div>

            <h1 className='border-b mt-8 pb-2 font-semibold'>Job Description</h1>

            <div className='mt-5 space-y-3'>
                <p><strong>Role:</strong> {job.title}</p>
                <p><strong>Location:</strong> {job.location}</p>
                <p><strong>Description:</strong> {job.description}</p>
                <p><strong>Experience:</strong> {job.experienceLevel} Years</p>
                <p><strong>Salary:</strong> ₹{formatSalary(job.salary)} LPA</p>
                <p><strong>Total Applicants:</strong> {job.applications?.length || 0}</p>
                <p><strong>Posted Date:</strong> {job.createdAt?.split("T")[0]}</p>
            </div>
        </div>
    )
}

export default JobDescription