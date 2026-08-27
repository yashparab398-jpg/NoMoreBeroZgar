import React, { useState } from 'react'
import { Button } from './ui/button'
import { Bookmark } from 'lucide-react'
import { Badge } from './ui/badge'
import { useNavigate } from 'react-router-dom'

const Job = ({ job }) => {
    const navigate = useNavigate();
    const [saved, setSaved] = useState(false);

    // 🔥 LOGO HELPERS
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

    const daysAgoFunction = (mongodbTime) => {
        if (!mongodbTime) return "Recently";
        const createdAt = new Date(mongodbTime);
        const currentTime = new Date();
        const diff = Math.floor((currentTime - createdAt) / (1000 * 60 * 60 * 24));
        return diff === 0 ? "Today" : `${diff} days ago`;
    };

    const experienceText = () => {
        if (job?.jobType === "Internship" || job?.experienceLevel === 0) {
            return "Fresher";
        }
        return `${job?.experienceLevel} Years Exp`;
    };

    return (
        <div className='relative p-6 rounded-3xl bg-white/80 backdrop-blur-xl border border-gray-200 shadow-lg 
        hover:shadow-[0_25px_60px_rgba(0,0,0,0.2)] hover:-translate-y-1 transition-all duration-300 overflow-hidden'>

            <div className='absolute inset-0 bg-gradient-to-br from-indigo-100/30 to-purple-100/30 opacity-0 hover:opacity-100 transition'></div>

            <div className='relative z-10'>
                
                {/* Top */}
                <div className='flex items-center justify-between'>
                    <p className='text-sm text-gray-500'>
                        {daysAgoFunction(job?.createdAt)}
                    </p>
                    <Button variant="outline" className="rounded-full hover:bg-gray-100">
                        <Bookmark />
                    </Button>
                </div>

                {/* Company */}
                <div className='flex items-center gap-3 my-4'>
                    <div className={`h-12 w-12 flex items-center justify-center rounded-xl bg-gradient-to-br ${getGradient(job?.companyName)} text-white font-bold text-lg shadow-md`}>
                        {getCompanyInitials(job?.companyName)}
                    </div>
                    <div>
                        <h1 className='font-semibold text-lg text-gray-800'>
                            {job?.companyName || "Company"}
                        </h1>
                        <p className='text-sm text-gray-500'>
                            {job?.location || "India"}
                        </p>
                    </div>
                </div>

                {/* Title */}
                <h1 className='font-bold text-lg text-gray-900 mb-2'>
                    {job?.title}
                </h1>

                {/* Description */}
                <p className='text-sm text-gray-600 line-clamp-2'>
                    {job?.description}
                </p>

                {/* Badges */}
                <div className='flex flex-wrap gap-2 mt-4'>
                    
                    <Badge className='bg-blue-50 text-blue-700 px-3 py-1 rounded-full'>
                        {job?.position} Positions
                    </Badge>

                    <Badge className='bg-green-50 text-green-700 px-3 py-1 rounded-full'>
                        {experienceText()}
                    </Badge>

                    <Badge className='bg-red-50 text-red-500 px-3 py-1 rounded-full'>
                        {job?.jobType}
                    </Badge>

                    <Badge className='bg-purple-50 text-purple-700 px-3 py-1 rounded-full'>
                        ₹{job?.salary 
                            ? (job.salary >= 100000 
                                ? (job.salary / 100000).toFixed(1) 
                                : job.salary)
                            : "0"} LPA
                    </Badge>
                </div>

                {/* Buttons */}
                <div className='flex gap-3 mt-5'>
                    <Button 
                        onClick={() => navigate(`/description/${job?._id}`)} 
                        variant="outline"
                        className="hover:bg-indigo-50"
                    >
                        Details
                    </Button>

                    <Button 
                        onClick={() => setSaved(!saved)}
                        className={`transition-all duration-300 ${
                            saved 
                            ? "bg-green-500 hover:bg-green-600" 
                            : "bg-gradient-to-r from-indigo-500 to-purple-600 hover:opacity-90"
                        } text-white`}
                    >
                        {saved ? "Saved" : "Save"}
                    </Button>
                </div>

            </div>
        </div>
    )
}

export default Job