import React, { useState } from 'react'
import { FaFileInvoice } from "react-icons/fa";

import { formatDate, getShortDate } from '../../utils/dateCalculationFunction';
import { authApi } from '../../utils/apiRequest';
import { formatNumber } from '../../utils/formatNumber';
import { pluralize } from '../../utils/grammer';
import publicAssets from '@/utils/publicApi';
import { Card, CardBody, Typography, Button } from '@/components/common/UI-Element';
import Link from 'next/link';
import Img from '@/components/Image';


const RoomBookingCard = ({ booking, openCancellationModal }: any) => {

    const assetUrl = publicAssets;
    const [loading, setLoading] = useState(false)


    const checkInDate = new Date(booking?.checkInDate);
    const today = new Date();

    // Compare dates to determine if the booking is upcoming
    const isUpcoming = checkInDate > today;



    //For dormitory we show the bed, for room we show the "room";
    const noOfRoomsOrBed = booking?.roomId?.slug === "dormitory" ? booking?.noOfAdults : booking?.noOfRooms

    return (

        // <Card className={isUpcoming && "border-2 border-dashed border-green-500"}>
        <Card >

            <CardBody className='flex gap-5 flex-col sm:flex-row  relative'>

                <div className=' flex justify-center w-full sm:w-[200px] h-full relative'>
                    <Img src={assetUrl + booking?.roomId?.images?.[0]} alt="" className='w-full h-full rounded-lg' />

                    {
                        booking?.bookingStatus === "cancelled" && (

                            <Img src="/images/cancelled2.png" alt="" className='absolute w-[60%] md:w-[80%]' />
                        )
                    }
                </div>

                <div className=" content flex flex-col gap-1 w-full">
                    {/* <h2 className='heading-sm '>Deluxe Room - Twin Bed</h2> */}
                    <Link href={`/room/${booking?.roomId?.slug}`}>
                        <Typography variant="h5" color="blue-gray">
                            {booking?.roomId?.name}
                        </Typography>

                    </Link>

                    <p className='para-sm'>{getShortDate(booking?.checkInDate)} 02:00PM to  {getShortDate(booking?.checkOutDate)} 11:00AM</p>


                    <div className='flex gap-2'>
                        <p className='para-sm'>{booking?.noOfAdults} {pluralize(booking?.noOfAdults, "Adult")}, {noOfRoomsOrBed} {pluralize(noOfRoomsOrBed, booking?.roomId?.slug === "dormitory" ? "Bed" : "Room")}</p>
                        <p></p>
                        {
                            booking?.breakfast ? (
                                <p className='para-sm'> | Breakfast: {booking?.breakfast} </p>
                            ) : null
                        }
                    </div>

                    <div className='flex flex-col md:flex-row justify-between gap-5 mt-3'>

                        <div className=' flex  items-center gap-5 justify-between'>


                            <h2 className='heading-sm text-primary'>Booking: ₹{formatNumber(booking?.amountPaid)}</h2>
                            <Link href={{pathname:`/receipt`,  query: { type: "room", id: booking.bookingId }}}>
                                <Button size='sm' variant='text' loading={loading} className='link flex gap-1 items-center capitalize' >
                                    <FaFileInvoice />
                                    Download Receipt
                                </Button>
                            </Link>
                        </div>

                        <div className='flex items-center gap-4 justify-between '>

                            <Link href={"/contact-us"} className='text-sm font-[600] cursor-pointer'>Need help?</Link>
                            {
                                isUpcoming && booking?.bookingStatus !== "cancelled" && (

                                    <Button variant='text' size='sm' color='red' className=' capitalize' onClick={e => {
                                        openCancellationModal({
                                            id: booking?._id,
                                            bookingId: booking?.bookingId,
                                            type: "room",
                                            name: booking?.roomId?.name
                                        })
                                    }}>Cancel booking  </Button>
                                )
                            }
                        </div>
                    </div>
                    <div className='absolute right-10 top-10 sm:block'>
                        <p className='font-bold bg-white p-1 rounded-sm text-sm'>Booking Id: {booking?.bookingId}</p>
                    </div>
                </div>
            </CardBody>
        </Card >

    )
}


export default RoomBookingCard