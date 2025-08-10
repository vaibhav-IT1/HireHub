import React from 'react'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import { Button } from '../ui/button'
import { Avatar, AvatarImage } from '../ui/avatar'
import { LogOut, User2 } from 'lucide-react'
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
        <div className="bg-white border-b border-black flex items-center h-20 px-4">
            {/* JobPortal extreme left */}
            <h1 className="text-4xl font-bold whitespace-nowrap">
                Hire<span className="text-[#F83002]">Hub</span>
            </h1>

            {/* Nav links + user section on extreme right */}
            <div className="flex items-center ml-auto gap-8">
                <ul className="flex font-semibold text-lg items-center gap-8">
                    {
                        user && user.role === 'recruiter' ? (
                            <>
                                <li><Link to="/admin/companies">Companies</Link></li>
                                <li><Link to="/admin/jobs">Jobs</Link></li>
                            </>
                        ) : (
                            <>
                                <li><Link to="/">Home</Link></li>
                                <li><Link to="/jobs">Jobs</Link></li>
                                <li><Link to="/browse">Browse</Link></li>
                            </>
                        )
                    }
                </ul>

                {
                    !user ? (
                        <div className="flex items-center gap-4">
                            <Link to="/login"><Button variant="outline" className="text-lg px-6 py-2">Login</Button></Link>
                            <Link to="/signup"><Button className="bg-[#6A38C2] hover:bg-[#5b30a6] text-lg px-6 py-2">Signup</Button></Link>
                        </div>
                    ) : (
                        <Popover>
                            <PopoverTrigger asChild>
                                <Avatar className="cursor-pointer">
                                    <AvatarImage src={user?.profile?.profilePhoto} alt="@shadcn" />
                                </Avatar>
                            </PopoverTrigger>
                            <PopoverContent className="w-80">
                                <div>
                                    <div className="flex gap-3 space-y-2">
                                        <Avatar className="cursor-pointer">
                                            <AvatarImage src={user?.profile?.profilePhoto} alt="@shadcn" />
                                        </Avatar>
                                        <div>
                                            <h4 className="font-semibold text-lg">{user?.fullname}</h4>
                                            <p className="text-base text-muted-foreground">{user?.profile?.bio}</p>
                                        </div>
                                    </div>
                                    <div className="flex flex-col my-3 text-gray-700">
                                        {
                                            user && user.role === 'student' && (
                                                <div className="flex w-fit items-center gap-3 cursor-pointer">
                                                    <User2 />
                                                    <Button variant="link" className="text-lg"><Link to="/profile">View Profile</Link></Button>
                                                </div>
                                            )
                                        }
                                        <div className="flex w-fit items-center gap-3 cursor-pointer">
                                            <LogOut />
                                            <Button onClick={logoutHandler} variant="link" className="text-lg">Logout</Button>
                                        </div>
                                    </div>
                                </div>
                            </PopoverContent>
                        </Popover>
                    )
                }
            </div>
        </div>
    )
}

export default Navbar
