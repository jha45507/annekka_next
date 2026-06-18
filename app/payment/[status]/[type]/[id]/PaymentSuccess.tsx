'use client';
import LoadingScreen from '@/components/common/LoadingScreen';
import { Button } from '@/components/common/UI-Element';
import Img from '@/components/Image';
import { authApi } from '@/utils/apiRequest';
import { formatNumber } from '@/utils/formatNumber';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import React, { useEffect, useState } from 'react'


interface PageProps {
        status: string;
        type: string;
        id: string;
}
export default function PaymentSuccess({status, type, id}:PageProps) {

    //If user not logged in, can't access this page.
    useEffect(() => {
        let user = localStorage.getItem("user");

        if (!user) {
            redirect("/")
        }
    }, [])




    // Extract parameters from URL

    // State to hold booking data
    const [bookingData, setBookingData] = useState<any>(null);
    const [loading, setLoading] = useState<any>(true);
    const [error, setError] = useState<any>(null);

    // useEffect to fetch booking data when payment is successful
    useEffect(() => {

        const fetchBookingData = async () => {
            try {

                setLoading(true)

                if (status === 'success') {
                    // API endpoint based on the type
                    let apiUrl = ``;

                    if (type === 'room') {
                        apiUrl = `/room-booking/bookingId/${id}`;
                    } else if (type === 'space') {
                        apiUrl = `/space-booking/bookingId/${id}`;       //change it for hall
                    } else {
                        setError('Invalid type.');
                        setLoading(false);
                        return;
                    }

                    const { data } = await authApi(apiUrl);

                    // console.log(data)
                    if (data.success) {
                        setBookingData(data?.data);
                    }
                    else {
                        redirect("/")
                        setBookingData(null)
                    }

                }

            } catch (error) {
                console.log(error)
            } finally {
                setLoading(false)
            }

        }

        fetchBookingData();

    }, [status, type, id]);  // Dependency array ensures the effect runs only when these values change

    // Handle when loading or error occurs
    if (loading) return <div>
        <LoadingScreen />
    </div>;
    //   if (error) return <div>{error}</div>;

    const imageUrl = status === "success" ? "/images/success.png" : "/images/failed.png"
    const msg = status === "success" ? "Your booking has been created successfully. You can now view all the details of your booking in the booking section. Thank you!" : "Your payment was unsuccessful. Please try again or contact support if the issue persists. Thank you for your understanding."
    const redirectUrl = status === "success" ? "/transactions" : "/"

    return (
        <div className='section'>


            <div className='wrapper'>
                <div className='flex justify-center items-center gap-5 flex-col'>

                    <h1 className='heading-md !text-3xl'>Payment {status === 'success' ? 'Successful' : 'Failed'}</h1>
                    <Img src={imageUrl} alt="" className='w-[100px] h-[100px]' />

                    {
                        bookingData && (
                            <>
                                <h2 className='heading !text-green-700'>₹{formatNumber(bookingData?.amountPaid)}</h2>
                                <small>ORDER ID: {bookingData?.razorpay_order_id}</small>
                            </>

                        )
                    }

                    <p className=' max-w-[50rem] text-center'>{msg}</p>

                    <Link href={redirectUrl}>
                        <Button className='bg-primary'>Go to {status === "success" ? "Booking" : "Home"} Page</Button>
                    </Link>


                </div>
            </div>

        </div>

    );
}
