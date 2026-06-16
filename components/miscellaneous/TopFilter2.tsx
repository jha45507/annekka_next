'use client';
import React, { use, useEffect, useRef, useState } from 'react';
import 'react-date-range/dist/styles.css'; // main css file
import 'react-date-range/dist/theme/default.css'; // theme css file
import { MdOutlineArrowDropDown } from "react-icons/md";
import { pluralize } from '../../utils/grammer';
import { Button } from '../common/UI-Element';
import { DateRange } from 'react-date-range';
import { usePathname } from 'next/navigation'
import { useRouter } from 'next/navigation'


import { set } from 'date-fns';
import Popover, { PopoverContent, PopoverHandler } from '../common/UI-Element/popover/Popover2';
import { IBookingDetails } from '@/type/BookingDetails';


const TopFilter2 = ({ bookingDetails, setBookingDetails }: { bookingDetails: IBookingDetails, setBookingDetails: any }) => {

    const pathname = usePathname();
    const router = useRouter();
    // Calculate the maximum selectable date (90 days from today)
    const today = new Date();
    const maxDate = new Date();
    maxDate.setDate(today.getDate() + 30);

    const [showGuestPopover, setShowGuestPopover] = useState<boolean>(false);
    const refOne = useRef<any>(null); // Ref for DateRange picker
    const [open, setOpen] = useState(false);
      const roomsGuestsRef = useRef<any>(null);

    useEffect(() => {
        document.addEventListener("click", hideOnClickOutside, true);
        return () => {
            document.removeEventListener("click", hideOnClickOutside, true);
        };
    }, []);

    const hideOnClickOutside = (e: any) => {
        if (refOne.current && !refOne.current.contains(e.target)) {
            setOpen(false);
        }
    };

    const handleDateChange = (item: any) => {

        let { startDate: checkInDate, endDate: checkOutDate } = item.selection;

        // Calculate the difference in days
        const diffInTime = checkOutDate.getTime() - checkInDate.getTime();
        const diffInDays = diffInTime / (1000 * 60 * 60 * 24); // Convert milliseconds to days

        if (diffInDays === 0) {
            // If check-in and check-out are the same, set check-out to the next day
            checkOutDate = new Date(checkInDate);
            checkOutDate.setDate(checkInDate.getDate() + 1);
        } else if (diffInDays > 7) {
            // If check-out is more than 7 days from check-in, limit it to 7 days
            checkOutDate = new Date(checkInDate);
            checkOutDate.setDate(checkInDate.getDate() + 7);
        }

        // Update the booking details state
        setBookingDetails({ ...bookingDetails, checkInDate, checkOutDate });
    };

    const handleChange = (e: any) => {
        setBookingDetails({ ...bookingDetails, [e.target.name]: e.target.value })
        // console.log({ name: e.target.name, value: e.target.value })
    }

    const handleAgeChange = (index: any, value: any) => {
        const childrenAgeCopy = [...bookingDetails?.childrenAge];

        childrenAgeCopy[index] = value;


        setBookingDetails({ ...bookingDetails, childrenAge: childrenAgeCopy })
    }

    const [deviceType, setDeviceType] = useState<number>(0);

    useEffect(() => {
        setDeviceType(window.innerWidth < 768 ? 1 : 2);
    }, [bookingDetails])

    // console.log(bookingDetails);

    return (
        <div className="h-[120px] py-2 bg-[url('/images/filter-bg.png')] p-0 sm:p-5">
            <div className="wrapper flex h-full justify-center items-center">
                <div className="relative grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5 min-w-full">

                    <div className="w-full bg-white flex flex-col overflow-hidden relative px-2 sm:px-4 py-0 sm:py-1 cursor-pointer" onClick={() => setOpen(!open)}>
                        <div className='flex justify-between items-center'>
                            <label className='text-black font-[500] '>Check-in</label>
                            <MdOutlineArrowDropDown size={25} />
                        </div>
                        <span className='para-sm'>{bookingDetails?.checkInDate.toLocaleDateString()}</span>
                    </div>

                    <div className="w-full bg-white flex flex-col overflow-hidden relative px-2 sm:px-4 py-0 sm:py-1  cursor-pointer" onClick={() => setOpen(!open)}>
                        <div className='flex justify-between items-center'>
                            <label className='text-black font-[500]'>Check-out</label>
                            <MdOutlineArrowDropDown size={25} />
                        </div>
                        <span className='para-sm'>{bookingDetails?.checkOutDate.toLocaleDateString()}</span>
                    </div>

                    <div className='w-full relative bg-white overflow-hidden  cursor-pointer'>
                        <Popover placement='bottom-start' >
                            <PopoverHandler >
                                <div id="_Rooms&Guests" className='border-none w-full h-full px-2 sm:px-4 py-0 sm:py-1 overflow-hidden'>
                                    <label htmlFor="adults" className='text-black font-[500]'>Rooms & Guests</label>
                                    <input
                                     
                                        type="text"
                                        name='adults'
                                        id='adults'
                                        min={1}
                                        value={`${bookingDetails?.noOfAdults} ${pluralize(bookingDetails?.noOfAdults, "Adult")}, ${bookingDetails?.noOfRooms} ${pluralize(bookingDetails?.noOfRooms, "Room")}, ${bookingDetails.children} Children`} className='w-full h-full border-none outline-none para-sm '
                                        placeholder='Rooms & Guest'
                                        onChange={e => null} />
                                </div>
                            </PopoverHandler>

                            <PopoverContent className='z-50! p-6 bg-white from-blue-50 to-purple-50 border-2 border-slate-200 rounded-xl shadow-2xl '>
                                <div className='w-[280px] flex flex-col'>
                                    <div className='flex justify-between '>
                                        <label htmlFor="noOfRooms">Rooms: </label>
                                        <select name="noOfRooms" id="rooms" className='border-none outline-none p-2' value={bookingDetails?.noOfRooms} onChange={(e) => handleChange(e)}>
                                            {
                                                Array.from({ length: 20 }).map((e, i) => {
                                                    return (<option key={i} value={i} > {i}</option>)
                                                    // return (<option key={i} value={i + 1} > {i + 1}</option>)
                                                })
                                            }
                                        </select>
                                    </div>

                                    <div className='flex justify-between'>
                                        <label htmlFor="noOfAdults">Adults: </label>

                                        <select name="noOfAdults" id="noOfAdults" className='border-none outline-none p-2' value={bookingDetails?.noOfAdults} onChange={(e) => handleChange(e)}>
                                            {
                                                [...Array(40)].map((item, index) => {
                                                    return (<option key={index} value={index} > {index}</option>)
                                                    // return (<option key={index} value={index + 1} > {index + 1}</option>)

                                                })
                                            }
                                        </select>
                                    </div>

                                    <div className='flex justify-between'>
                                        <label htmlFor="children">
                                            Children:
                                            <p className='text-[10px]'>0-10Years Old</p>
                                        </label>
                                        <select name="children" id="children" className='border-none outline-none p-2' value={bookingDetails?.children} onChange={(e) => handleChange(e)}>
                                            {
                                                [...Array(40)].map((item, index) => {
                                                    return (<option key={index} value={index} > {index}</option>)

                                                })
                                            }

                                        </select>
                                    </div>
                                    <hr className='' />
                                    <div className='max-h-[150px] grid grid-cols-2 gap-3 mt-3 overflow-y-scroll'>
                                        {
                                            [...Array(Number(bookingDetails.children))].map((item: any, index: any) => {
                                                return (
                                                    <div key={index} className='flex items-center  justify-between'>
                                                        <label htmlFor={index}>Child {index + 1}</label>
                                                        <select name={index} id="children" className='border outline-none p-1' value={bookingDetails?.childrenAge[index]} onChange={(e) => handleAgeChange(index, e.target.value)}>
                                                            <option disabled value={0} >Age</option>
                                                            {
                                                                [...Array(10)].map((item, index) => {
                                                                    return (<option key={index} value={index + 1} > {index + 1}</option>)

                                                                })
                                                            }
                                                        </select>
                                                    </div>
                                                )
                                            })
                                        }
                                    </div>
                                    {/* <hr /> */}
                                    <div className='flex justify-end mt-2'>
                                        <Button className='bg-primary rounded-none!' size='sm' onClick={() => document.getElementById("_Rooms&Guests")?.click()}>Close</Button>
                                    </div>
                                </div>
                            </PopoverContent>
                            {/* <label htmlFor="adults" className='text-gray-600 text-sm font-[500]'>Adults:</label> */}
                        </Popover>
                    </div>

                    <Button className='bg-primary w-full' onClick={()=>{pathname ==='/' && router.push('/rooms')}}>Search</Button>

                    {open && (
                        <div className='absolute top-[50px] sm:top-[60px] z-50 max-w-full' ref={refOne}>
                            <DateRange
                                editableDateInputs={true}
                                onChange={handleDateChange}
                                moveRangeOnFirstSelection={false}
                                ranges={[{ startDate: bookingDetails?.checkInDate, endDate: bookingDetails?.checkOutDate, key: "selection" }]}
                                months={deviceType}
                                direction='horizontal'
                                minDate={new Date()}
                                maxDate={maxDate}
                                showMonthArrow={true}
                                showDateDisplay={false}
                                dateDisplayFormat="dd MM yyyy"
                                scroll={{
                                    // enabled: true,
                                    // monthHeight:200,
                                    // longMonthHeight: PropTypes.number, // some months has 1 more row than others
                                    // monthWidth: PropTypes.number, // just used when direction="horizontal"
                                    calendarWidth: 300, // defaults monthWidth * months
                                    // calendarHeight: PropTypes.number, // defaults monthHeight * months
                                }}
                            />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TopFilter2;