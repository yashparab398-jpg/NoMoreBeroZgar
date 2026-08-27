import React from 'react'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import { Button } from '../ui/button'
import { Avatar, AvatarImage } from '../ui/avatar'
import { LogOut, User2, MessageCircle } from 'lucide-react' // ✅ added icon
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'
import { USER_API_END_POINT } from '@/utils/constant'
import { setUser } from '@/redux/authSlice'
import { toast } from 'sonner'

const Navbar = () => {
    const { user } = useSelector(store => store.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const logoutHandler = async () => {
        try {
            const res = await axios.get(`${USER_API_END_POINT}/logout`, { withCredentials: true });
            if (res.data.success) {
                dispatch(setUser(null));
                navigate("/");
                toast.success(res.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response.data.message);
        }
    }

    return (
        <div className='sticky top-0 z-50 backdrop-blur-xl bg-gradient-to-r from-[#0f172a]/90 via-[#1e1b4b]/90 to-[#312e81]/90 border-b border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.25)]'>
            
            <div className='flex items-center justify-between mx-auto max-w-7xl h-16 px-4 text-white'>
                
                {/* Logo */}
                <h1 className="font-extrabold tracking-wide font-[Poppins] cursor-pointer flex items-end gap-1 transition-transform hover:scale-105">
                    <span className="text-3xl">No</span>
                    <span className="text-xl bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent">
                        More
                    </span>
                    <span className="text-3xl text-white-600">BeroZgar.in</span>
                </h1>

                {/* Nav Links */}
                <div className='flex items-center gap-10'>
                    
                    <ul className='flex items-center gap-6 font-medium text-white/90'>
                        
                        <li>
                            <Link to="/" className="relative group px-1 py-1 transition hover:text-white">
                                Home
                                <span className="absolute left-0 bottom-0 h-[2px] w-0 bg-gradient-to-r from-indigo-400 to-purple-500 transition-all duration-300 group-hover:w-full"></span>
                            </Link>
                        </li>

                        <li>
                            <Link to="/jobs" className="relative group px-1 py-1 transition hover:text-white">
                                Jobs
                                <span className="absolute left-0 bottom-0 h-[2px] w-0 bg-gradient-to-r from-indigo-400 to-purple-500 transition-all duration-300 group-hover:w-full"></span>
                            </Link>
                        </li>

                        <li>
                            <Link to="/browse" className="relative group px-1 py-1 transition hover:text-white">
                                Browse
                                <span className="absolute left-0 bottom-0 h-[2px] w-0 bg-gradient-to-r from-indigo-400 to-purple-500 transition-all duration-300 group-hover:w-full"></span>
                            </Link>
                        </li>

                        {/* 💬 NEW CHAT BUTTON */}
                        {
                            user && (
                                <li>
                                    <Link 
                                        to="/chat" 
                                        className="relative group px-1 py-1 transition hover:text-white flex items-center gap-1"
                                    >
                                        <MessageCircle size={18} />
                                        Chat
                                        <span className="absolute left-0 bottom-0 h-[2px] w-0 bg-gradient-to-r from-indigo-400 to-purple-500 transition-all duration-300 group-hover:w-full"></span>
                                    </Link>
                                </li>
                            )
                        }

                    </ul>

                    {/* Auth Section */}
                    {
                        !user ? (
                            <div className='flex items-center gap-2'>
                                
                                <Link to="/login">
                                    <Button className="bg-transparent border border-white/40 text-white hover:bg-white hover:text-black transition-all duration-300">
                                        Login
                                    </Button>
                                </Link>

                                <Link to="/signup">
                                    <Button className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300">
                                        Signup
                                    </Button>
                                </Link>

                            </div>
                        ) : (
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Avatar className="cursor-pointer ring-2 ring-white/30 hover:ring-white transition">
                                        <AvatarImage src={user?.profile?.profilePhoto} />
                                    </Avatar>
                                </PopoverTrigger>

                                <PopoverContent className="w-80 backdrop-blur-xl bg-white/80 border border-gray-200 shadow-xl">
                                    
                                    <div>
                                        <div className='flex gap-3'>
                                            <Avatar>
                                                <AvatarImage src={user?.profile?.profilePhoto} />
                                            </Avatar>
                                            <div>
                                                <h4 className='font-medium'>{user?.fullname}</h4>
                                                <p className='text-sm text-gray-500'>{user?.profile?.bio}</p>
                                            </div>
                                        </div>

                                        <div className='flex flex-col mt-3 text-gray-600'>
                                            
                                            {
                                                user?.role === 'student' && (
                                                    <div className='flex items-center gap-2 cursor-pointer hover:text-indigo-600 transition'>
                                                        <User2 size={18} />
                                                        <Link to="/profile">View Profile</Link>
                                                    </div>
                                                )
                                            }

                                            {/* 💬 CHAT IN DROPDOWN */}
                                            <div className='flex items-center gap-2 mt-2 cursor-pointer hover:text-indigo-600 transition'>
                                                <MessageCircle size={18} />
                                                <Link to="/chat">Chat</Link>
                                            </div>

                                            <div className='flex items-center gap-2 mt-2 cursor-pointer hover:text-red-500 transition'>
                                                <LogOut size={18} />
                                                <span onClick={logoutHandler}>Logout</span>
                                            </div>
                                        </div>
                                    </div>

                                </PopoverContent>
                            </Popover>
                        )
                    }

                </div>
            </div>
        </div>
    )
}

export default Navbar