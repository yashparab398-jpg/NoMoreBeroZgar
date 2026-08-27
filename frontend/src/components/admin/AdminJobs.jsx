import React, { useEffect, useState } from 'react'
import Navbar from '../shared/Navbar'
import { Input } from '../ui/input'
import { Button } from '../ui/button' 
import { useNavigate } from 'react-router-dom' 
import { useDispatch } from 'react-redux' 
import AdminJobsTable from './AdminJobsTable'
import useGetAllAdminJobs from '@/hooks/useGetAllAdminJobs'
import { setSearchJobByText } from '@/redux/jobSlice'
import { ArrowLeft } from 'lucide-react'

const AdminJobs = () => {
  useGetAllAdminJobs();
  const [input, setInput] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setSearchJobByText(input));
  }, [input]);

  return (
    <div>
      <Navbar />

      <div className='max-w-6xl mx-auto my-10 px-4'>

        {/* 🔥 Header Section */}
        <div className="flex items-center justify-between mb-6">

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/admin/companies")}
              className="flex items-center gap-2 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            <div>
              <h1 className="text-2xl font-bold text-gray-800">Manage Jobs</h1>
              <p className="text-sm text-gray-500">View and manage your posted jobs</p>
            </div>
          </div>

          <Button onClick={() => navigate("/admin/jobs/create")}>
            New Jobs
          </Button>
        </div>

        {/* 🔍 Search */}
        <div className='flex items-center justify-between my-5'>
          <Input
            className="w-fit"
            placeholder="Filter by name, role"
            onChange={(e) => setInput(e.target.value)}
          />
        </div>

        {/* 📋 Table */}
        <div className="bg-white rounded-xl shadow-sm border p-4">
          <AdminJobsTable />
        </div>

      </div>
    </div>
  )
}

export default AdminJobs