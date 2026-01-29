'use client';
import React, { useEffect, useState } from 'react';
// import { formatDate } from '../../utils/dateCalculationFunction.js';
import { useApi } from '../../utils/apiRequest';
import PrintButton from './PrintButton';
import { formatDate } from '../../utils/dateCalculationFunction';
import { formatNumber, toWords } from '../../utils/formatNumber';
import { pluralize } from '../../utils/grammer';

const RoomBookingReceipt = ({ id }: any) => {

    const apiUrl = `/room-booking/bookingId/${id}`
    const { data, isLoading } = useApi(apiUrl);
    const [booking, setBooking] = useState<any>({})



    useEffect(() => {

        setBooking(data?.data)


    }, [data])

    console.log(booking,  " RoomBookingReceipt")

    return (
        <div className='absolute w-full min-h-full bg-white z-50 top-0'>
            <div className="relative bg-transparent p-5 max-w-4xl mx-auto border-2 border-black">

                <header className=" mb-6 flex flex-col gap-0 ">

                    <div className="flex flex-col items-center ">
                        <img src="/logo/annekaa-heights-logo.png" alt="Annekaa Heights Guest House" className="w-[40%] mb-2" />
                    </div>

                    <div className='flex flex-col gap-1 justify-center items-center text-[12px]'>
                        <p className="mt-2 text-black text-xl">Dhanya Hospitality Pvt Ltd</p>
                        <p className="text-sm">
                            NH-2 & Bhaktivedanta Swami Marg, Vrindavan, Chhatikara, Adjacent to Chaar Dham, Uttar Pradesh - (India) 281121
                        </p>
                        <p className="text-sm">
                            GSTIN: 09AAJCG7381E1ZB
                        </p>
                        <p className="text-sm ">support@annekaaheights.com, www.annekaaheights.com</p>
                        <p className="text-sm ">+91 9997000603 / +91 9997000604</p>
                    </div>
                </header>

                <div className=" border-t-2 border-gray-400  "></div>
                <p className='text-black text-xl text-center py-1'>Reservation Voucher</p>
                <div className=" border-t-2 border-gray-400 "></div>

                <div className=" mt-10 text-[14px]">
                    <div className="grid grid-cols-1 gap-4 mt-5 md:grid-cols-2">
                        <div className='flex flex-col gap-2'>

                            <p className=''>
                                <span className='font-medium '>Guest Name: </span>
                                <span> {booking?.guestDetails?.[0]?.name || booking?.userId?.name} </span>
                            </p>
                            <p className=''>
                                <span className='font-medium'>Mobile: </span>
                                <span> {booking?.guestDetails?.[0]?.phone || booking?.userId?.phone}</span>
                            </p>
                            <p className=''>
                                <span className='font-medium'>Email: </span>
                                <span>  {booking?.guestDetails?.[0]?.email || booking?.userId?.email} </span>
                            </p>
                            <p className=''>
                                <span className='font-medium'>Address: </span>
                                <span> {booking?.userId?.address || "NA"} </span>
                            </p>
                            <p className=''>
                                <span className='font-medium'>City: </span>
                                <span> {booking?.userId?.city || "NA"} </span>
                            </p>

                            <p className=''>
                                <span className='font-medium'>PAN/Aadhaar: </span>
                                <span> {booking?.userId?.panNo || "NA"}</span>
                            </p>

                        </div>

                        <div className='flex flex-col gap-2'>
                            <p className=''>
                                <span className='font-medium'>Booking Id: </span>
                                <span>  {booking?.bookingId} </span>
                            </p>
                            <p className=''>
                                <span className='font-medium'>Booking Date: </span>
                                <span>  {formatDate(booking?.createdAt)} </span>
                            </p>
                            <p className=''>
                                <span className='font-medium'>Arrivel Date: </span>
                                <span>  {formatDate(booking?.checkInDate)} </span>
                            </p>
                            <p className=''>
                                <span className='font-medium'>Departure Date: </span>
                                <span>  {formatDate(booking?.checkOutDate)} </span>
                            </p>
                            <p className=''>
                                <span className='font-medium'>Total Room:</span>
                                <span> {booking?.noOfRooms} </span>
                            </p>
                            <p className=''>
                                <span className='font-medium'>Mode of Payment:</span>
                                <span> Online </span>
                            </p>
                        </div>
                    </div>
                </div>

                <div className="content mt-10 w-full text-[14px]">
                    <div className="overflow-x-auto">
                        <table className="table-auto w-full mb-2">
                            <caption className='font-medium' > Adults : {booking?.noOfAdults} | Children : {booking?.children?.length} | Extra Bed : {booking?.extraAdults} </caption>
                            <thead>
                                <tr >
                                    <th className='font-medium text-left p-2'>Description</th>
                                    <th className='font-medium text-left p-2'>Quantity</th>
                                    <th className='font-medium text-left p-2'>Price</th>
                                    <th className='font-medium text-left p-2'>No. of Days</th>
                                    <th className='font-medium text-left p-2'>Total</th>
                                </tr>
                            </thead>
                            <tbody>

                                {
                                    booking?.items?.map((item:any, i:number) => {
                                        return (
                                            <tr key={i}>
                                                <td className='p-2'>{item?.type}</td>
                                                <td className='p-2 text-right md:text-left'>  
                                                    {item?.type?.startsWith("Dor")
                                                        ? booking?.noOfAdults + " " : item?.quantity + " "
                                                    }
                                                </td>
                                                <td className='p-2 text-right md:text-left'>{formatNumber(item?.rate)}</td>
                                                <td className='p-2 text-right md:text-left'>{booking?.noOfDays}</td>
                                                <td className='p-2 text-right md:text-left'>{formatNumber(item?.amountWithoutTax)}</td>
                                            </tr>
                                        )
                                    })
                                }

                            </tbody>
                            <tfoot>
                                <tr>
                                    <td colSpan={4} className='p-2'><span className='font-medium'>Subtotal</span></td>
                                    <td className='p-2 text-right md:text-left'>{formatNumber(booking?.totalAmountWithoutTax)}</td>
                                </tr>
                                <tr>
                                    <td colSpan={4} className='p-2'><span className='font-medium'>Tax ({booking?.taxRate * 100}%)</span></td>
                                    <td className='p-2 text-right md:text-left'>{formatNumber(booking?.totalAmountWithTax - booking?.totalAmountWithoutTax)}</td>
                                </tr>
                                <tr>
                                    <td colSpan={4} className='p-2'><span className='font-medium'>Total Amount (₹)</span></td>
                                    <td className='p-2 text-right md:text-left'>{formatNumber(booking?.totalAmountWithTax)}</td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>
                    <p id="amount-in-words" className='p-2'><span className='font-medium '>Amount in Words: </span> Rupees {toWords(booking?.totalAmountWithTax || 0)} only</p>
                    <p className='p-2'><span className='font-medium'>Payment Id: </span> {booking?.razorpay_payment_id}</p>

                    <footer className="text-center text-sm  mt-10 p-2 bg-gray-400">
                        Head Office: Unit No. 405, 3rd Floor, J K House, Plot No. 32, Pusa Road, New Delhi -110005
                    </footer>
                </div>

                <div className="mt-6 flex justify-center z-50">
                    <PrintButton />
                </div>
            </div>
        </div>
    );
};

export default RoomBookingReceipt;