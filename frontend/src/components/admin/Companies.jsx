import React, { useEffect, useState } from 'react'
import Navbar from '../shared/Navbar'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import CompaniesTable from './CompaniesTable'
import { useNavigate } from 'react-router-dom'
import useGetAllCompanies from '@/hooks/useGetAllCompanies'
import { useDispatch } from 'react-redux'
import { setSearchCompanyByText } from '@/redux/companySlice'
import { Plus, Briefcase, Eye } from 'lucide-react'

const Companies = () => {
    useGetAllCompanies();
    const [input, setInput] = useState("");
    const navigate = useNavigate();
    const dispatch = useDispatch();

    useEffect(()=>{
        dispatch(setSearchCompanyByText(input));
    },[input]);

    return (
        <div>
            <Navbar />
            <div className='max-w-6xl mx-auto my-10'>
                
                <div className='flex items-center justify-between my-5'>
                    <Input
                        className="w-fit"
                        placeholder="Filter by name"
                        onChange={(e) => setInput(e.target.value)}
                    />

                    <div className="flex gap-3">

                        {/* ⚪ New Company (WHITE) */}
                        <Button 
                            onClick={() => navigate("/admin/companies/create")}
                            variant="outline"
                            className="bg-white text-black border border-gray-300 hover:bg-gray-100"
                        >
                            <Plus className="mr-2 h-4 w-4" />
                            New Company
                        </Button>

                        {/* 🟢 Add Job (GREEN) */}
                        <Button 
                            onClick={() => navigate("/admin/jobs/create")}
                            className="bg-green-600 hover:bg-green-700 text-white"
                        >
                            <Briefcase className="mr-2 h-4 w-4" />
                            Add Job
                        </Button>

                        {/* 🟣 View Jobs (UNCHANGED) */}
                        <Button 
                            onClick={() => navigate("/admin/jobs")}
                            className="bg-purple-600 hover:bg-purple-700 text-white"
                        >
                            <Eye className="mr-2 h-4 w-4" />
                            View Jobs
                        </Button>

                    </div>
                </div>

                <CompaniesTable/>
            </div>
        </div>
    )
}

export default Companies