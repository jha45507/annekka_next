import React, { useState } from 'react'
import { formatDate, formatTime } from '../../utils/dateCalculationFunction';
import { formatNumber } from '../../utils/formatNumber';
import { FaFileInvoice } from 'react-icons/fa'
import publicAssets from '@/utils/publicApi';
import { Card, CardBody, Typography, Button } from '@/components/common/UI-Element';
import Link from 'next/link';
import Img from '@/components/Image';


const SpaceBookingCard = ({ booking, openCancellationModal }: any) => {

    const assetUrl = publicAssets;
    const [loading,setLoading] = useState(false);
    const fromDate = new Date(booking?.fromDate);
    const today = new Date();

    // Compare dates to determine if the booking is upcoming
    const isUpcoming = fromDate > today;

    return (

        // <Card className={isUpcoming && booking?.bookingStatus !== "cancelled" ? "border-2 border-dashed border-green-500" : ""}>
        <Card >
            <CardBody className='flex gap-5 flex-col sm:flex-row  relative'>

                <div className=' flex justify-center w-full sm:w-[200px] relative'>
                    <Img src={assetUrl + booking?.space?.images?.[0]} alt="" className='w-full rounded-lg' />

                    {
                        booking?.bookingStatus === "cancelled" && (

                            <Img src="/images/cancelled2.png" alt="" className='absolute w-[60%] md:w-[80%]' />
                        )
                    }

                </div>

                <div className=" content flex flex-col gap-1 w-full">
                    {/* <h2 className='heading-sm '>{booking?.space?.name}</h2> */}
                    <Link href={`/space/${booking?.space?.slug}`}>
                        <Typography variant="h5" color="blue-gray">
                            {booking?.space?.name}
                        </Typography>
                    </Link>
                    <p className='para-sm'>{formatDate(booking?.fromDate)} - {formatDate(booking?.toDate)} </p>
                    <p className='para-sm'>{formatTime(booking?.slot?.startTime)} - {formatTime(booking?.slot?.endTime)} | {booking?.slot?.name === "half-day" ? "4Hrs" : "8Hrs"}</p>
                    <div className='flex flex-col md:flex-row justify-between gap-5 mt-3 '>

                        <div className=' flex  items-center gap-5 justify-between'>
                            <h2 className='heading-sm text-primary'>Booking: ₹{formatNumber(booking?.amountPaid)}</h2>

                            <Link href={{pathname:`/receipt`, query:{ type: "space", id: booking.bookingId }}}>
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
                                            type: "space",
                                            name: booking?.space?.name
                                        })
                                    }}> Cancel booking  </Button>
                                )
                            }
                        </div>
                    </div>
                    <div className='absolute right-10 top-10 sm:block'>
                        <p className='font-bold bg-white p-1 rounded-sm text-sm'>Booking Id: <span>{booking.bookingId}</span></p>
                    </div>
                </div>
            </CardBody>
        </Card>

    )
}


export default SpaceBookingCard;