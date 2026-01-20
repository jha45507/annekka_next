'use client';
import Chaardham from "@/components/common/Chaardham";
import { useApi } from "@/utils/apiRequest";
import { useState, useEffect } from "react";
import { FaCheckCircle } from "react-icons/fa";
import RoomBookingCard from "./RoomBookingCard";
import publicAssets from "@/utils/publicApi";
import LoadingScreen from "@/components/common/LoadingScreen";
import TopFilter2 from "@/components/miscellaneous/TopFilter2";
import ImageSlider from "@/components/common/ImageSlider";
import HowToReachAnnekka from "@/components/common/HowToReachAnnekka";
import { useBookingStore } from "@/context/bookingStore";

const RoomDetails = ({slug}: any) => {
    const [showMoreContent, setShowMoreContent] = useState(false);
    const [isRoomAvailable, setIsRoomAvailable] = useState(true);
    const [errorMsg, setErrorMsg] = useState("");
    const [loading, setLoading] = useState(false);
    const state =  useBookingStore(
    (state) => state.bookingDetails
  );;

    const today = new Date();
    today.setHours(12, 0, 0, 0); // Set check-in time to today 12 PM

    const [breakfast, setBreakfast] = useState(0); //Defing the breakfast in top level component, reason is we have to pass breakfast in the url. Because tax is calculated based on breakfast

    const checkOutDate = new Date(today);
    checkOutDate.setDate(checkOutDate.getDate() + 1); // Set check-out to the next day

    const defaultNoOfAdults = 2;
    const [bookingDetails, setBookingDetails] = useState(state || {
        noOfAdults: defaultNoOfAdults,
        noOfRooms: 1,
        checkInDate: today,
        checkOutDate: checkOutDate,
        children: 0,
        childrenAge: [],
    });

    const { data, error, isLoading }: any = useApi(`/room/check-individual-availability?slug=${slug}&checkIn=${bookingDetails?.checkInDate}&checkOut=${bookingDetails?.checkOutDate}&noOfAdults=${bookingDetails?.noOfAdults}&children=${bookingDetails?.children}&noOfRooms=${bookingDetails.noOfRooms}&breakfast=${breakfast}`);

    const [roomData, setRoomData] = useState<any>({});

    useEffect(() => {

        //When the data is available then only execute the below code. Otherwise data will be in loading state and we set that Rom not available.
        if(isLoading){
            return
        }0

        setIsRoomAvailable(data?.success);

        if (!data?.success) {
            setErrorMsg(data?.msg || "Room not available");
        }

        if (slug && data?.data) {
            setRoomData(data?.data);
        }
    }, [slug, data]);

  const assetUrl = publicAssets;

    return (
        <div className=''>
            {/* <RoomDetailsHelmet roomData={roomData} slug={slug} assetUrl={assetUrl} /> */}

            {(isLoading || loading) && <LoadingScreen />}

            <TopFilter2 bookingDetails={bookingDetails} setBookingDetails={setBookingDetails} />

            <div className="wrapper">
                <div className='grid grid-cols-10 gap-5 mt-10'>
                    <div className='col-span-10 md:col-span-6 lg:col-span-7 z-0'>
                        <ImageSlider images={roomData?.images || []} />

                        <div className='md:hidden'>
                            <RoomBookingCard roomData={roomData} bookingDetails={bookingDetails} isRoomAvailable={isRoomAvailable} errorMsg={errorMsg} breakfast={breakfast} setBreakfast={setBreakfast} isLoading={isLoading}/>
                        </div>

                        <div className="about mt-5 flex flex-col gap-2">
                            <div className='room-content-container flex flex-col gap-5 para-sm text-justify' dangerouslySetInnerHTML={{ __html: showMoreContent ? roomData?.content : roomData?.content?.slice(0, 250) }}></div>
                            <span className='text-primary cursor-pointer' onClick={e => setShowMoreContent(!showMoreContent)}>read {showMoreContent ? "less" : "more"}</span>
                        </div>

                        <div className='mt-10'>-----------
                            <h2 className='heading-sm'>Amenities </h2>
                            <div className='flex items-center flex-wrap gap-5 mt-5'>
                                {roomData?.features?.map((item: any, i: number) => (
                                    <p className='p-1 px-4 para-sm flex border-2 border-gray-200 items-center gap-2 rounded-full' key={i}>
                                        <FaCheckCircle size={15} className='text-' />{item}
                                    </p>
                                ))}
                            </div>
                        </div>

                        <div className='mt-10'>
                            <HowToReachAnnekka />
                        </div>
                    </div>

                    <div className='hidden md:block md:col-span-4 lg:col-span-3 sticky top-28 left-0 right-0 h-[500px]'>
                        <RoomBookingCard roomData={roomData} bookingDetails={bookingDetails} isRoomAvailable={isRoomAvailable} errorMsg={errorMsg} breakfast={breakfast} setBreakfast={setBreakfast} isLoading={isLoading}/>
                    </div>
                </div>

                <div className='mt-10'>
                    <Chaardham />
                </div>
            </div>
        </div>
    )
}

export default RoomDetails;