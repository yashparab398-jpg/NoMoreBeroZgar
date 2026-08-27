import React from 'react'
import { Badge } from './ui/badge'
import { useNavigate } from 'react-router-dom'

const LatestJobCards = ({ job }) => {
    const navigate = useNavigate();

    
    const formatSalary = (salary) => {
        if (!salary) return "0";
        return salary >= 100000
            ? (salary / 100000).toFixed(1)
            : salary;
    };

    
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

    return (
        <div 
            onClick={() => navigate(`/description/${job._id}`)} 
            className='relative p-5 rounded-3xl bg-white/70 backdrop-blur-xl border border-white/30 shadow-lg cursor-pointer 
            hover:shadow-[0_25px_60px_rgba(99,102,241,0.35)] hover:-translate-y-2 transition-all duration-300 group overflow-hidden'
        >

            {/* Glow */}
            <div className='absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition'></div>

            <div className='relative z-10'>

                {/* Company + Logo */}
                <div className='flex items-center gap-3 mb-2'>
                    
                    <div className={`h-10 w-10 flex items-center justify-center rounded-xl bg-gradient-to-br ${getGradient(job?.companyName)} text-white font-bold text-sm shadow-md`}>
                        {getCompanyInitials(job?.companyName)}
                    </div>

                    <div>
                        <h1 className='font-semibold text-lg text-gray-800 group-hover:text-indigo-600 transition'>
                            {job?.companyName || job?.company?.name || "Company"}
                        </h1>
                        <p className='text-sm text-gray-500'>
                            {job?.location || "India"}
                        </p>
                    </div>
                </div>

                {/* Title */}
                <h1 className='font-bold text-lg my-2 text-gray-900 group-hover:text-indigo-700 transition'>
                    {job?.title}
                </h1>

                {/* Description */}
                <p className='text-sm text-gray-600 line-clamp-2'>
                    {job?.description}
                </p>

                {/* Badges */}
                <div className='flex flex-wrap items-center gap-2 mt-4'>
                    
                    <Badge className='bg-blue-50 text-blue-700 font-semibold px-3 py-1 rounded-full'>
                        {job?.position} Positions
                    </Badge>

                    <Badge className='bg-red-50 text-[#F83002] font-semibold px-3 py-1 rounded-full'>
                        {job?.jobType}
                    </Badge>

                    {/* ✅ FIXED SALARY */}
                    <Badge className='bg-purple-50 text-[#7209b7] font-semibold px-3 py-1 rounded-full'>
                        ₹{formatSalary(job?.salary)} LPA
                    </Badge>

                </div>
            </div>
        </div>
    )
}

export default LatestJobCards