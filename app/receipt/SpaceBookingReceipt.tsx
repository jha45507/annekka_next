import React, { useEffect, useState } from 'react';
import { useApi } from '../../utils/apiRequest';
import PrintButton from './PrintButton';
import { formatDate, formatTime } from '../../utils/dateCalculationFunction';
import { formatNumber, toWords } from '../../utils/formatNumber';

const SpaceBookingReceipt = ({ id }: any) => {

    const apiUrl = `/space-booking/bookingId/${id}`
    const { data, isLoading } = useApi(apiUrl);
    const [booking, setBooking] = useState<any>({})

    useEffect(() => {
        setBooking(data?.data)
    }, [data])


    return (
        <div className='absolute w-full min-h-full bg-white z-50 top-0'>
            <div className="relative bg-transparent p-5 max-w-4xl mx-auto border-2 border-black">

                <header className=" mb-6 flex flex-col gap-0 ">

                    <div className="flex flex-col items-center border-r-2">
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
                    <div className="grid grid-cols-1 gap-4 mt-5 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 ">
                        <div className='flex flex-col gap-2'>

                            <p className=''>
                                <span className='font-medium '>Guest Name: </span>
                                <span> {booking?.name || booking?.userId?.name} </span>
                            </p>
                            <p className=''>
                                <span className='font-medium'>Mobile: </span>
                                <span> {booking?.phone || booking?.userId?.phone}</span>
                            </p>
                            <p className=''>
                                <span className='font-medium'>Email: </span>
                                <span>  {booking?.email || booking?.userId?.email} </span>
                            </p>
                            <p className=''>
                                <span className='font-medium'>Address: </span>
                                <span> {booking?.address || "NA"} </span>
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
                                <span className='font-medium'>Event Date: </span>
                                <span>  {formatDate(booking?.fromDate)} </span>
                            </p>
                            <p className=''>
                                <span className='font-medium'>Event Timing: </span>
                                <span>  {formatTime(booking?.slotDetails?.startTime)} - {formatTime(booking?.slotDetails?.endTime)}</span>
                            </p>

                            <p className=''>
                                <span className='font-medium'>Capacity:</span>
                                <span> {booking?.spaceDetails?.maxCapacity} </span>
                            </p>
                            <p className=''>
                                <span className='font-medium'>No. of Guest:</span>
                                <span> {booking?.totalGuest} </span>
                            </p>
                        </div>
                    </div>
                </div>

                <div className="content mt-10 w-full text-[14px]">
                    <div className="overflow-x-auto">
                        <table className="table-auto w-full mb-2">
                           <thead>
                                <tr >
                                    <th className='font-medium text-left p-2'>Hall Name</th>
                                    <th className='font-medium text-left p-2'>Rate</th>
                                    <th className='font-medium text-left p-2'>Days</th>
                                    <th className='font-medium text-left p-2'>Tax Rate</th>
                                    <th className='font-medium text-left p-2'>Tax Amount</th>
                                    <th className='font-medium text-left p-2'>Total Amount</th>
                                </tr>
                            </thead>
                            <tbody>

                                {
                                    booking?.items?.map((item: any, i:number) => {
                                        return (
                                            <tr key={i}>
                                                <td className='p-2'>{item?.name}</td>
                                                <td className='p-2 text-right md:text-left'>{formatNumber(item?.rate)}</td>
                                                <td className='p-2 text-right md:text-left'>{formatNumber(booking?.noOfDays)}</td>
                                                <td className='p-2 text-right md:text-left'>18%</td>
                                                <td className='p-2 text-right md:text-left'>{formatNumber(item?.taxAmount)}</td>
                                                <td className='p-2 text-right md:text-left'>{formatNumber(item?.totalAmountWithTax)} </td>
                                            </tr>
                                        )
                                    })
                                }
                            </tbody>
                        </table>
                    </div>
                    <p id="amount-in-words" className='p-2'><span className='font-medium '>Amount in Words: </span> Rupees {toWords(booking?.amountPaid || 0)} only</p>
                    <p className='p-2'><span className='font-medium'>Payment Id: </span> {booking?.razorpay_payment_id}</p>


                    <li className='mt-10 list-disc text-sm'>Any cancellation/refund will be as per the company policy as in the https://www.annekaaheights.com/refund-policy-annekaa.</li>

                    <footer className="text-center text-sm  mt-10 p-2 bg-gray-400" style={{ printColorAdjust: "exact" }}>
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

export default SpaceBookingReceipt;