'use client';
import ActivitiesAttractions from '@/components/common/ActivitiesAttractions';
import Chaardham from '@/components/common/Chaardham';
import HighlightsOfAnnekka from '@/components/common/HighlightsOfAnnekka';
import LoadingScreen from '@/components/common/LoadingScreen';
import RoomCard from '@/components/common/RoomCard';
import { Tab } from '@/components/common/UI-Element/Tab';
import { Tabs } from '@/components/common/UI-Element/Tabs';
import { TabsHeader } from '@/components/common/UI-Element/TabsHeader';
import TopFilter2 from '@/components/miscellaneous/TopFilter2';
import { useBookingStore } from '@/context/bookingStore';
import { useApi } from '@/utils/apiRequest';
import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation';
import { usePathname } from 'next/navigation'


const RoomList = () => {

  const router = useRouter();
   const pathname = usePathname()

  const today = new Date();
  today.setHours(12, 0, 0, 0); // Set check-in time to today 12 PM

  const checkOutDate = new Date(today);
  checkOutDate.setDate(checkOutDate.getDate() + 1); // Set check-out to the next day
  // checkOutDate.setHours(11, 0, 0, 0); // Set check-out time to 11 AM

  const {bookingDetails, setBookingDetails} =  useBookingStore();
  // const [bookingDetails, setBookingDetails] = useState({
  //   noOfAdults: 0,
  //   noOfRooms: 0,
  //   checkInDate: today,
  //   checkOutDate: checkOutDate,
  //   children: 0,
  //   childrenAge: [],
  // });

  // const [bookingDetails, setBookingDetails] = useState({
  //   noOfAdults: 0,
  //   noOfRooms: 1,
  //   checkInDate: today,
  //   checkOutDate: checkOutDate,
  //   children: 0,
  //   childrenAge: [],
  // });

  const [breakfastActiveTab, setBreakfastActiveTab] = useState("without-brekfast");
  const { data, error, isLoading }: any = useApi(`/room/check-availability?checkIn=${bookingDetails?.checkInDate}&checkOut=${bookingDetails?.checkOutDate}&noOfAdults=${bookingDetails?.noOfAdults}&noOfRooms=${bookingDetails?.noOfRooms}`)

  const [availableRooms, setAvailableRooms] = useState([]);
  const [otherRooms, setOtherRooms] = useState([]);

  useEffect(() => {
    if (data) {
      const filteredAvailableRooms = data?.data.availableRooms.filter((room: any) =>
        breakfastActiveTab === "with-brekfast" ? room?.breakfastAllowed : !room?.breakfastAllowed
      );
      const filteredOtherRooms = data?.data.otherRooms.filter((room: any) =>
        breakfastActiveTab === "with-brekfast" ? room?.breakfastAllowed : !room?.breakfastAllowed
      );

      setAvailableRooms(filteredAvailableRooms);
      setOtherRooms(filteredOtherRooms);
    } else {
      setAvailableRooms([]);
      setOtherRooms([]);
    }
  }, [data, breakfastActiveTab, bookingDetails]);


  return (
    <div className=''>
      {/* <RoomListHelmet /> */}
      {/* top filter */}
      <div>
        {/* <TopFilter bookingDetails={bookingDetails} setBookingDetails={setBookingDetails} handleSearch={handleSearch} /> */}
        <TopFilter2 bookingDetails={bookingDetails} setBookingDetails={setBookingDetails} />
      </div>
      {pathname !== '/' && <div className="wrapper">
        <Tabs value={breakfastActiveTab} onChange={(value) => setBreakfastActiveTab(value)}>
          <TabsHeader className="mt-10"
            indicatorProps={{
              className: "bg-primary",
            }}
          >
            <Tab
              value={"without-brekfast"}
              className={breakfastActiveTab === "without-brekfast" ? "text-white" : "text-black"}
              onClick={() => setBreakfastActiveTab("without-brekfast")}
            >
              Without Breakfast
            </Tab>
            <Tab
              value={"with-brekfast"}
              onClick={() => setBreakfastActiveTab("with-brekfast")}
              className={breakfastActiveTab === "with-brekfast" ? "text-white" : ""}

            >
              With Breakfast
            </Tab>
          </TabsHeader>
        </Tabs>

        {isLoading &&
          (
            <LoadingScreen />
          )
        }
        {
          availableRooms.length !== 0 && (
            <div className='mt-5'>
              {/* <h2 className='heading !text-left'>Available Rooms: </h2> */}
              <div className='flex flex-col gap-8 mt-'>

                {
                  availableRooms?.map((room: any) => {
                    return (<RoomCard key={room?._id} room={room} bookingDetails={bookingDetails} />)
                  })
                }

                {/* Remining rooms */}

              </div>

            </div>
          )
        }
        {
          otherRooms?.length !== 0 && (
            <div className='mt-10'>
              {/* <h2 className='heading !text-left'>Other Rooms: </h2> */}
              <div className='flex flex-col gap-8 mt-5'>


                {
                  otherRooms?.map((room: any) => {
                    return (<RoomCard key={room?._id} room={room} bookingDetails={null} />)
                  })
                }

              </div>

            </div>
          )
        }
        <div className='mt-20'>
          <HighlightsOfAnnekka />
        </div>
        <div className='mt-20'>
          <ActivitiesAttractions />
        </div>
        <div className='mt-20'>
          <Chaardham />
        </div>
      </div>}
    </div>
  )
}

export default RoomList