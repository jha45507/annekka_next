'use client';
import React, { useState } from 'react';
import { FaAngleDown } from "react-icons/fa6";
import { FaHome } from 'react-icons/fa';
import { IoMenu, IoClose } from "react-icons/io5";
import { useDispatch, useSelector } from 'react-redux';
import { deleteUser } from '@/context/userSlice';
import { openMenu } from '@/context/signupModalSlice';
import LoginModal from './LoginModal';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Button from './common/UI-Element/Button';
import { Menu, MenuHandler, MenuList, MenuItem, Typography } from './common/UI-Element';
import { setLogin } from '@/utils/isLogin';
import Img from './Image';

const Navbar = () => {
    const [drawerOpen, setDrawerOpen] = useState(false);
    const dispatch = useDispatch();
    const user = useSelector((state: any) => state.user)


    const handleLogout = async () => {
        console.log("Sign out")
        dispatch(deleteUser())
        setLogin(false);
    }



    const handleOpenSignUpModal = () => {
        dispatch(openMenu())
        setLogin(true);
        // setDialogOpen(!dialogOpen)
    }


    const toggleDrawer = () => {
        setDrawerOpen(!drawerOpen);
    };

    return (
        <>
            <div id="navbar" className='flex flex-col md:flex-col-reverse bg-white border-b border-gray-300  sticky top-0 left-0 right-0 z-40 '>

                {/* Mini Chaardham nav */}
                {/* <div className="w-full 0 wrapper flex flex-row  gap-5 justify-between  items-center px-2 py-0" >

                    



                    <div className='flex flex-col  items-end md:hidden  '>
                        <Link href={"https://www.chaardham.in"}>
                            <Img src="/images/chaardham-vrindavan.png" alt="Chaar Dham Temple Vrindavan" className='w-[150px]' />
                        </Link>
                    </div>

                    <div className='md:hidden'>
                        {
                            user._id ? (

                                <ProfileMenu handleLogout={handleLogout} />
                            ) : (

                                <Button variant='filled' size='sm' className='bg-primary my-2.5 ' onClick={handleOpenSignUpModal}>Sign up</Button>
                            )
                        }
                    </div>
                </div> */}


                {/* Main Annekaa Navbar */}
                <div className="sm:p-2">
                    {/* Top nav */}
                    <div className='wrapper flex items-center justify-between '>

                        <div className='max-w-[250px]'>
                            {/* <Link href={"/"} className=' flex items-end gap-2 w-full'> */}
                            {/* <img src="/logo/faviconTransparent.png" alt="chardham logo" className='hidden sm:block w-10 h-8' />
                                <img src="/logo/logoName.png" alt="chardham logo" className='' /> */}
                            {/* <img src="/logo/AHlogo.png" alt="chardham logo" className='w-[75%]' />
                            </Link> */}

                            <Link href={"/"} className='flex md:flex-col items-center gap-2 md:gap-0 '>
                                <Img src="/logo/favicon2.jpg" alt="Annekaa Heights Logo" className='w-[40px] sm:w-[50px] ' width={50} height={50}/>
                                <div className='flex flex-col items-center gap-0 leading-[1] '>
                                    <h2 className=' logo-font '>Annekaa Heights</h2>
                                    <span className='para-sm !text-red-400  !text-[10px] sm:!text-[11px]'>Experience spiritual journey</span>

                                </div>
                            </Link>
                        </div>

                        <nav className='hidden md:block'>
                        <ul className='flex items-center gap-10 '>

                            <li className='link'>
                                <Link href="/">Home</Link>
                            </li>
                            <li className='link'>
                                <Link href="about-us">About Us</Link>
                            </li>
                            <li className="relative group/item">

                                <span className="link flex items-center gap-1 cursor-pointer">
                                    Booking <FaAngleDown />
                                </span>

                                <ul className="z-10 dropdown absolute p-2 border bg-white shadow-md min-w-[220px] top-8 left-0 -translate-x-[10%] rounded-md flex flex-col gap-5 opacity-0 invisible group-hover/item:opacity-100 group-hover/item:visible group-hover/item:translate-y-0 transition-all duration-500 ">
                                    <li className="link">
                                        <Link href="/rooms">
                                            Room Booking
                                        </Link>
                                    </li>
                                    <li className="link">
                                        <Link href="/space-booking">
                                            Space Booking
                                        </Link>
                                    </li>
                                    {/* <li className="link">
                                        <Link href="/space/maa-saraswati-spiritual-hall">
                                            Maa Saraswati Spiritual Hall
                                        </Link>
                                    </li>
                                    <li className="link">
                                        <Link href="/space/swami-vivekanand-auditorium" className='text-nowrap'>
                                            Swami Vivekanand Auditorium
                                        </Link>
                                    </li>
                                    <li className='link'>
                                        <Link href="/space/indra-multipurpose-hall" onClick={toggleDrawer}>Indra Multipurpose Hall</Link>
                                    </li>

                                    <li className='link'>
                                        <Link href="/space/arjun-amphitheater" onClick={toggleDrawer}>Arjun Amphitheater</Link>
                                    </li>
                                    <li className='link'>
                                        <Link href="/space/bhojnalaya-halls" onClick={toggleDrawer}>Bhojnalaya Halls</Link>
                                    </li>
                                    {/* <li className='link'>
                                        <Link href="/space/jai-mala" onClick={toggleDrawer}>Jai Mala Booking</Link>
                                    </li> */}
                                </ul>
                            </li>

                            <li className='link'>
                                <Link href="/facilities">Facilities</Link>
                            </li>
                            {/* <li className='link'>
                                <Link href="/">Gallery</Link>
                            </li> */}
                            <li className='link'>
                                <Link href="/contact-us">Contact Us</Link>
                            </li>



                        </ul>
                        </nav>
                        <div className='flex items-center justify-center'>
                             <div className='md:hidden'>
                                {
                                    user._id ? (

                                        <ProfileMenu handleLogout={handleLogout} />
                                    ) : (

                                        <Button variant='filled' size='sm' className='bg-primary m-3 ' onClick={handleOpenSignUpModal}>Sign up</Button>
                                    )
                                }
                            </div>
                            <IoMenu size={30} className='cursor-pointer block md:hidden' onClick={toggleDrawer} />
                        </div>
                        <div className=' hidden md:flex  flex-col  items-end   '>
                            <span className=' font-[400] hidden sm:block'>Adjacent to</span>
                            <Link href={"https://www.chaardham.in"}>
                                <Img src="/images/chaardham-vrindavan.png" alt="Chaar Dham Temple Vrindavan" className='w-[150px] ' />
                            </Link>
                        </div>
                        <div className='hidden md:block'>
                            {
                            user._id ? (

                                <ProfileMenu handleLogout={handleLogout} />
                            ) : (

                                <Button variant='filled' size='sm' className='bg-primary ' onClick={handleOpenSignUpModal}>Sign up</Button>
                            )
                        }
                        </div>
                    </div>
                </div>


                {/* drawer for small screen */}
                <div tabIndex={1} className={`overflow-y-scroll fixed top-0 left-0 h-full w-[80%] bg-white z-50 transform ${drawerOpen ? 'translate-x-0 ' : '-translate-x-full '} transition-transform duration-700 md:hidden`} onBlur={e => setDrawerOpen(false)}>

                    <div className='flex justify-between items-center p-4 border-b border-gray-100'>
                        <h2 className='logo-font'>Annekaa Heights</h2>
                        <IoClose size={28} className='cursor-pointer text-gray-700 hover:text-gray-900' onClick={toggleDrawer} />
                    </div>



                    <nav className='p-4'>
                        <ul className='flex flex-col items-start gap-6'>
                            <li className='link'>

                                <Link href="/" onClick={toggleDrawer} className='flex items-center gap-3'> <FaHome />Home</Link>
                            </li>
                            {
                                user._id && (

                                    <li className="link">
                                        <Link href="/profile" onClick={toggleDrawer} className='flex items-center gap-3'> Profile</Link>
                                    </li>
                                )
                            }
                            {
                                user._id && (

                                    <li className='link'>
                                        <Link href="/transactions" onClick={toggleDrawer}>MY Transactions</Link>
                                    </li>
                                )
                            }
                            <li className='link'>
                                <Link href="/facilities" onClick={toggleDrawer}>Facilites</Link>
                            </li>

                            <hr className='bg-subtle h-[2px] w-full' />
                            <li className='link'>
                                <Link href="/rooms" onClick={toggleDrawer}>Room Booking</Link>
                            </li>
                             <li className='link'>
                                <Link href="/space-booking" onClick={toggleDrawer}>Space Booking</Link>
                            </li>
                            <li className='link'>
                                <Link href="/space/maa-saraswati-spiritual-hall" onClick={toggleDrawer}>Maa Saraswati Spiritual Hall</Link>
                            </li>
                            <li className='link'>
                                <Link href="/space/swami-vivekanand-auditorium" onClick={toggleDrawer}>Swami Vivekanand Auditorium</Link>
                            </li>
                            <li className='link'>
                                <Link href="/space/indra-multipurpose-hall" onClick={toggleDrawer}>Indra Multipurpose Hall</Link>
                            </li>
                            <li className='link'>
                                <Link href="/space/arjun-amphitheater" onClick={toggleDrawer}>Arjun Amphitheater</Link>
                            </li>
                            <li className='link'>
                                <Link href="/space/bhojnalaya-halls" onClick={toggleDrawer}>Bhojnalaya Halls</Link>
                            </li>

                            <hr className='bg-subtle h-[2px] w-full' />

                            <li className='link'>
                                <Link href="/about-us" onClick={toggleDrawer}>About Us</Link>
                            </li>
                            <li className='link'>
                                <Link href="/contact-us" onClick={toggleDrawer}>Contact Us</Link>
                            </li>

                            <li className='link'>
                                <Link href="https://www.chaardham.in" onClick={toggleDrawer}>Chardham</Link>
                            </li>
                            <hr className='bg-subtle h-[2px] w-full' />

                            {
                                user._id ? (
                                    <li className='link text-primary text-md'>
                                        <Button variant='outlined' size='sm' href="#" onClick={e => { toggleDrawer(); handleLogout(); }}>Logout</Button>
                                    </li>

                                ) : (
                                    <div className='flex gap-5'>
                                        <Button className='bg-primary' onClick={e => { toggleDrawer(); handleOpenSignUpModal(); }}>Login</Button>
                                    </div>
                                )
                            }
                        </ul>
                    </nav>
                </div>


                {/* Overlay to close the drawer when clicking outside */}
                {drawerOpen && (
                    <div
                        className="fixed inset-0 bg-black/50 z-40"
                        onClick={toggleDrawer}
                    />
                )}


            </div>

            <LoginModal />
        </>
    );;
}




function ProfileMenu({ handleLogout }: any) {
    const router = useRouter();
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);

    const closeMenu = (key: any) => {
        if (key === 'Log Out') {
            handleLogout()
        }
        else if (key === "Transactions") {
            // redirect to booking page
            router.push("/transactions")
        }
        else if (key === "Profile") {
            router.push("/profile")
        }
        setIsMenuOpen(false);

    }

    // profile menu component
    const profileMenuItems = [
        {
            label: "Profile",
            // icon: UserCircleIcon,
        },
        {
            label: "Transactions",
            // icon: Cog6ToothIcon,
        },

        // {
        //     label: "Help",
        //     // icon: LifebuoyIcon,
        // },
        {
            label: "Log Out",
            // icon: PowerIcon,
        },
    ];


    return (
        <Menu open={isMenuOpen} handler={setIsMenuOpen} placement="bottom-end" >
            <MenuHandler >
                <Button
                    variant="text"
                    color="blue-gray"
                    className="flex items-center gap-1 rounded-full py-0.5 pr-2 pl-0.5 lg:ml-auto"
                >
                    <Img src="/images/profile.png" width={30} height={30} alt="" />
                    <FaAngleDown
                        strokeWidth={2.5}
                        className={`h-3 w-3 transition-transform ${isMenuOpen ? "rotate-180" : ""
                            }`}
                    />
                </Button>
            </MenuHandler>
            <MenuList className="p-1 right-0">
                {profileMenuItems.map(({ label, icon }: any, key) => {
                    const isLastItem = key === profileMenuItems.length - 1;
                    return (
                        <MenuItem
                            key={label}
                            onClick={(e: any) => closeMenu(label)}
                            className={`flex items-center gap-2 rounded ${isLastItem
                                ? "hover:bg-red-500/10 focus:bg-red-500/10 active:bg-red-500/10"
                                : ""
                                }`}
                        >

                            <Typography
                                as="span"
                                variant="small"
                                className=" font-normal uppercase "
                                color={isLastItem ? "red" : "inherit"}
                            >
                                {label}
                            </Typography>
                        </MenuItem>
                    );
                })}
            </MenuList>
        </Menu>
    );
}

export default Navbar;