'use client';
import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux';
import { authApi } from '../../utils/apiRequest';
import RoomBookingCard from './RoomBookingCard';
import SpaceBookingCard from './SpaceBookingCard';
import mergeAndSortByDate from '../../utils/mergeAndSortByDate';
import LoadingScreen from '../../components/common/LoadingScreen';
// import { Helmet } from 'react-helmet';
import { Dialog, DialogHeader, Typography, DialogBody, DialogFooter, Button, Textarea } from '@/components/common/UI-Element';
import Link from 'next/link';


const UserBooking = () => {

    const user = useSelector((state: any) => state.user)
    const [loading, setLoading] = useState(false)
    const [userBooking, setUserBooking] = useState<any>([]);
    const [showCancellationModal, setShowConcellationModal] = useState(false)
    const [cancelBooking, setCancelBooking] = useState<any>({})
    const [reason, setReason] = useState("");
    const [refresh, setRefresh] = useState(false)




    useEffect(() => {

        //If userId is not available, exit the function. Don't call api with undefine userId
        if (!user?._id) {
            return;
        }


        const fetchBookings = async () => {
            try {
                setLoading(true)

                const [roomBookingResponse, hallBookingResponse] = await Promise.all([
                    authApi.get(`/room-booking/userId/${user?._id}`),
                    authApi.get(`/space-booking/userId/${user?._id}?site=annekaa`)
                ]);

                const roomData = roomBookingResponse.data;
                const spaceData = hallBookingResponse.data;

                const mergedBookingData = mergeAndSortByDate(roomData?.data, spaceData?.data);

                setUserBooking(mergedBookingData);
            } catch (error) {
                console.error('Error fetching bookings:', error);
            } finally {
                setLoading(false)
            }
        };

        fetchBookings();
    }, [user?._id, refresh]);




    //This function will set the booking Data which has to be cancelled.
    const openCancellationModal = (data: any) => {
        setCancelBooking(data);
        setShowConcellationModal(true)
    }


    const handleCancelBooking = async () => {
        try {
            setLoading(true)

            const url = cancelBooking?.type === "room" ? "/room-booking/cancel" : "/space-booking/cancel"


            const { data } = await authApi.post(url, {
                id: cancelBooking?.id,
                bookingId: cancelBooking?.bookingId,
                reason: reason
            })

            if (data?.success) {
                setShowConcellationModal(false)
                setRefresh(!refresh);           //Refresh the booking.
                setCancelBooking({})
            }


        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    };

    // console.log(userBooking)

    return (
        <section className=''>
            {/* <Helmet>
                <title>Book Your Stay at Annekaa Heights</title>
                <meta name="description" content="Plan your visit to Annekaa Heights today. Book your stay & enjoy a spiritual retreat with comfortable rooms, serene surroundings, and focused amenities." />
                <link rel="canonical" href={window.location.href} />
                <meta property="og:url" content={window.location.href} />
                <meta name="twitter:url" content={window.location.href} />
            </Helmet> */}

            <div className="wrapper">
                <div className='mt-10'>

                    <div className='flex flex-col gap-5 py-5  rounded-sm mt-10 '>
                        <h2 className='heading-md'>All Transactions</h2>
                        {
                            userBooking?.map((booking: any, i: number) => {

                                if (booking?.roomId) {
                                    return (
                                        <RoomBookingCard key={i} booking={booking} openCancellationModal={openCancellationModal} />
                                    )
                                } else {
                                    return (
                                        <SpaceBookingCard key={i} booking={booking} openCancellationModal={openCancellationModal} />
                                    )

                                }
                            })
                        }

                    </div>

                </div>


            </div>

            {/* This component is not created yet */}
            {
                loading && (
                    <LoadingScreen />
                )
            }



            {/* Cancellation Dialog */}
            <Dialog open={showCancellationModal} size="sm" handler={() => setShowConcellationModal(false)}>
                <div className="flex items-center justify-between">
                    <DialogHeader className="flex flex-col items-start">
                        {" "}
                        <Typography className="mb-1" variant="h4">
                            {cancelBooking?.name}
                        </Typography>
                    </DialogHeader>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="mr-3 h-5 w-5"
                        onClick={e => setShowConcellationModal(false)}
                    >
                        <path
                            fillRule="evenodd"
                            d="M5.47 5.47a.75.75 0 011.06 0L12 10.94l5.47-5.47a.75.75 0 111.06 1.06L13.06 12l5.47 5.47a.75.75 0 11-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 01-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 010-1.06z"
                            clipRule="evenodd"
                        />
                    </svg>
                </div>
                <DialogBody>
                    <div className="grid gap-6">

                        <Textarea label="Cancellation reason" value={reason} onChange={(e: any) => setReason(e.target.value)} />
                    </div>
                </DialogBody>
                <DialogFooter className="">
                    <Button variant="text" disabled={loading} color="gray" className='w-full bg-primary' onClick={handleCancelBooking}>
                        {loading ? "Cancelling..." : "Cancel Booking"}
                    </Button>

                    <div className='text-center  w-full'>

                        <p className='para-sm text-center mt-2'> By continuing you agree to our <Link href={"/refund-policy-annekaa"} className='underline'>Refund Policy</Link></p>
                    </div>


                </DialogFooter>
            </Dialog>

        </section>
    )
}

export default UserBooking;


