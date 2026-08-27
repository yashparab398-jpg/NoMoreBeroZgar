import React, { useEffect } from 'react'
import Navbar from '../shared/Navbar'
import ApplicantsTable from './ApplicantsTable'
import axios from 'axios'
import { APPLICATION_API_END_POINT } from '@/utils/constant'
import { useParams, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { setAllApplicants } from '@/redux/applicationSlice'
import { ArrowLeft } from 'lucide-react'

const Applicants = () => {
    const params = useParams()
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const { applicants } = useSelector(store => store.application)

    useEffect(() => {
        const fetchAllApplicants = async () => {
            try {
                const res = await axios.get(
                    `${APPLICATION_API_END_POINT}/${params.id}/applicants`,
                    { withCredentials: true }
                )
                dispatch(setAllApplicants(res.data.job))
            } catch (error) {
                console.log(error)
            }
        }
        fetchAllApplicants()
    }, [])

    return (
        <div>
            <Navbar />

            <div className='max-w-7xl mx-auto my-10 px-4'>

                {/* 🔥 Header */}
                <div className="flex items-center justify-between mb-6">

                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => navigate("/admin/jobs")}
                            className="flex items-center gap-2 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition"
                        >
                            <ArrowLeft className="w-4 h-4" />
                        </button>

                        <div>
                            <h1 className='text-2xl font-bold text-gray-800'>
                                Applicants ({applicants?.applications?.length || 0})
                            </h1>
                            <p className="text-sm text-gray-500">
                                Manage candidates for this job
                            </p>
                        </div>
                    </div>

                </div>

                {/* 📋 Table */}
                <div className="bg-white rounded-xl shadow-sm border p-4">
                    <ApplicantsTable />
                </div>

            </div>
        </div>
    )
}

export default Applicants