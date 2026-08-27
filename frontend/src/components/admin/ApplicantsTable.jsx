import React from 'react'
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from '../ui/table'

import {
    Popover,
    PopoverContent,
    PopoverTrigger
} from '../ui/popover'

import {
    MoreHorizontal,
    CheckCircle,
    XCircle
} from 'lucide-react'

import { useSelector } from 'react-redux'
import { toast } from 'sonner'
import { APPLICATION_API_END_POINT } from '@/utils/constant'
import axios from 'axios'

const ApplicantsTable = () => {
    const { applicants } = useSelector(store => store.application)

    const statusHandler = async (status, id) => {
        try {
            const res = await axios.post(
                `${APPLICATION_API_END_POINT}/status/${id}/update`,
                { status },
                { withCredentials: true }
            )

            if (res.data.success) {
                toast.success(res.data.message)
            }
        } catch (error) {
            toast.error("Error")
        }
    }

    // ✅ Resume viewer
    const getViewUrl = (url) => {
        return `https://docs.google.com/gview?url=${encodeURIComponent(url)}&embedded=true`
    }

    return (
        <div>
            <Table>
                <TableCaption>A list of your recent applied users</TableCaption>

                <TableHeader>
                    <TableRow>
                        <TableHead>FullName</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Contact</TableHead>
                        <TableHead>Resume</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {
                        applicants?.applications?.map((item) => (
                            <TableRow key={item._id} className="hover:bg-gray-50 transition">

                                <TableCell className="font-medium">
                                    {item?.applicant?.fullname}
                                </TableCell>

                                <TableCell>
                                    {item?.applicant?.email}
                                </TableCell>

                                <TableCell>
                                    {item?.applicant?.phoneNumber}
                                </TableCell>

                                {/* ✅ Resume */}
                                <TableCell>
                                    {
                                        item.applicant?.profile?.resume ? (
                                            <a
                                                href={getViewUrl(item.applicant.profile.resume)}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-blue-600 hover:underline font-medium"
                                            >
                                                {item.applicant.profile.resumeOriginalName}
                                            </a>
                                        ) : (
                                            "NA"
                                        )
                                    }
                                </TableCell>

                                <TableCell>
                                    {item?.createdAt?.split("T")[0]}
                                </TableCell>

                                {/* 🔥 ACTION COLUMN */}
                                <TableCell className="text-right">
                                    <Popover>
                                        <PopoverTrigger>
                                            <MoreHorizontal className="cursor-pointer text-gray-500 hover:text-gray-700 transition" />
                                        </PopoverTrigger>

                                        <PopoverContent className="w-44 p-2 rounded-xl shadow-lg border bg-white">

                                            {/* ✅ ACCEPT */}
                                            <div
                                                onClick={() => statusHandler("Accepted", item._id)}
                                                className="flex items-center gap-2 px-3 py-2 rounded-lg text-green-600 hover:bg-green-50 cursor-pointer transition-all"
                                            >
                                                <CheckCircle className="w-4 h-4" />
                                                <span className="font-medium">Accept</span>
                                            </div>

                                            {/* ❌ REJECT */}
                                            <div
                                                onClick={() => statusHandler("Rejected", item._id)}
                                                className="flex items-center gap-2 px-3 py-2 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer transition-all mt-1"
                                            >
                                                <XCircle className="w-4 h-4" />
                                                <span className="font-medium">Reject</span>
                                            </div>

                                        </PopoverContent>
                                    </Popover>
                                </TableCell>

                            </TableRow>
                        ))
                    }
                </TableBody>
            </Table>
        </div>
    )
}

export default ApplicantsTable