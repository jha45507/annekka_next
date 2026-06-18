'use client';
import { FaCheck } from "react-icons/fa6";
import { useMemo, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';

// import required modules
import { Autoplay, FreeMode, Navigation, Thumbs } from 'swiper/modules';
import { pluralize } from '../../utils/grammer';
import publicAssets from "@/utils/publicApi";
import Link from "next/link";
import { Card, CardBody, Typography, Button } from "./UI-Element";
import { useBookingStore } from "@/context/bookingStore";
import { formatNumber } from "@/utils/formatNumber";
import Img from "../Image";

export default function RoomCard({ room, bookingDetails }: any) {

    const [thumbsSwiper, setThumbsSwiper] = useState(null);
    const setBookingDetails = useBookingStore(
        (state) => state.setBookingDetails
    );
    const domain = publicAssets;


    const roomImages = useMemo(() => room?.images?.slice(0, 5) || [], [room?.images]);
    const roomImagesAlts = useMemo(() => room?.imageAltTags?.slice(0, 5) || [], [room?.imageAltTags]);
    const roomFeatures = useMemo(() => room?.features?.slice(0, 5) || [], [room?.features]);
    const roomPrice = room?.totalRoomPriceWithoutTax || room?.price;
    const taxRate: any = room && room?.taxRate === undefined ? undefined : room?.taxRate * 100;
    // const taxRate = room?.taxRate * 100;


    return (
        <Card className='max-w-full mx-auto md:min-w-full'>
            <CardBody className='flex  flex-col md:flex-row gap-5 p-3 sm:p-5'>
                <div className='flex md:flex-row gap-3 border  w-full md:max-w-[25rem] h-[200px] sm:h-[300px] md:h-[200px] '>
                    <Swiper style={{ '--swiper-navigation-color': '#fff', '--swiper-pagination-color': '#fff' } as any}
                        autoplay={{
                            delay: 3000,
                            disableOnInteraction: false,
                        }}
                        spaceBetween={10}
                        // navigation={true}
                        thumbs={{ swiper: thumbsSwiper }}
                        modules={[FreeMode, Thumbs, Autoplay]}
                        className="mySwiper2 h-full"
                    >
                        {
                            roomImages?.map((imgUrl: any, i: any) => {
                                return (
                                    <SwiperSlide key={i}>
                                        <Img src={domain + imgUrl} alt={roomImagesAlts[i]} className='h-full w-full' />
                                    </SwiperSlide>
                                )
                            })
                        }
                    </Swiper>

                    <Swiper
                        direction={'vertical'}
                        onSwiper={setThumbsSwiper as any}
                        spaceBetween={10}
                        slidesPerView={4}
                        freeMode={true}
                        watchSlidesProgress={true}
                        modules={[FreeMode, Navigation, Thumbs]}
                        className="mySwiper relative min-w-[60px] h-full"
                    >
                        {
                            roomImages?.map((imgUrl: any, i: number) => {
                                return (
                                    <SwiperSlide key={i}>
                                        <Img src={domain + imgUrl} alt="" className='w-full h-[40px] sm:h-auto md:h-[40px]' />
                                    </SwiperSlide>
                                )
                            })
                        }
                    </Swiper>
                </div>

                <div className="w-full min-h-full content flex flex-col gap-3">

                    <Link href={`/room/${room?.slug}`} onClick={() => setBookingDetails(bookingDetails)}>
                        <Typography variant="h4" color="blue-gray">
                            {room?.name}
                        </Typography>
                    </Link>

                    {roomFeatures.length > 0 && (
                        <ul className="flex gap-3 flex-wrap text-sm">
                            {roomFeatures.map((feature: any, i: number) => (
                                <li key={i} className="text-sm px-2">
                                    {feature}
                                </li>
                            ))}
                            <li className="text-sm text-primary">
                                <Link href={`/room/${room?.slug}`} onClick={() => setBookingDetails(bookingDetails)}>
                                    +{room?.features?.length - roomFeatures.length} more
                                </Link>
                            </li>
                        </ul>
                    )}

                    {
                        room?.price < room?.originalPrice && room?.totalRoomsRequired &&(
                            <p className='px-2 text-green-600 text-xs'>
                                Summer cool discount {" "}
                                <span className="font-bold ">
                                    ₹{(room?.originalPrice - room?.price) * Number(room?.totalRoomsRequired)}
                                </span>
                               {" "}  till 31st July 2026 
                                
                            </p>
                        )
                    }

                    <div>
                        <div className='flex flex-col gap-2'>

                            {
                                room?.breakfastAllowed && (
                                    <p className='flex items-center gap-2 font-bold text-green-800 text-xs '>
                                        <FaCheck /> Breakfast Available
                                    </p>

                                )
                            }

                        </div>
                    </div>
                </div>

                <div className='w-full !min-h-full flex justify-start md:justify-end items-start md:items-end '>

                    <div className='flex flex-col justify-start md:justify-center md:items-center gap-8 w-full'>
                        <div className="price ">
                            <div className='flex items-center gap-2 md:justify-center'>

                                {
                                    room?.price < room?.originalPrice && room?.totalRoomsRequired && (
                                        <p className='text-gray-500 line-through text-sm'>
                                            ₹{
                                                formatNumber((room.totalRoomPriceWithoutTax + (room?.totalRoomsRequired * (room?.originalPrice - room?.price))))
                                            }
                                        </p>
                                    )
                                }
                                <Typography variant="h4" color="blue-gray" className='text-center items-center'> ₹{formatNumber(room?.totalRoomPriceWithoutTax || room?.price)}</Typography>
                                <p className='text-sm'>{room?.noOfDays || 1} Night</p>
                            </div>
                            <div>
                                <p className={'text-sm md:text-center' + (taxRate === undefined ? " text-red-500" : "")} >
                                    {
                                        taxRate ? (
                                            <>
                                                {bookingDetails?.noOfAdults != 0 ? bookingDetails?.noOfAdults : room.minCapacity} Adults {" | "}

                                                {room?.roomType === "DOR" ?
                                                    bookingDetails?.noOfAdults != 0 ?
                                                        bookingDetails?.noOfAdults + " " + pluralize(bookingDetails?.noOfAdults, "Bed")
                                                        :
                                                        room?.minCapacity + " " + pluralize(room?.minCapacity, "Bed")
                                                    :
                                                    room?.totalRoomsRequired + " " + pluralize(room?.totalRoomsRequired, "Room") || pluralize(1, "Room")
                                                }
                                            </>
                                        ) :
                                            (<>
                                                {room?.roomType === "DOR" ?
                                                    bookingDetails?.noOfAdults != 0 ?
                                                        (bookingDetails?.noOfAdults ?? "") + " " + pluralize(bookingDetails?.noOfAdults, "Bed")
                                                        :
                                                        (room?.minCapacity ?? "") + " " + pluralize(room?.minCapacity, "Bed")
                                                    :
                                                    (room?.totalRoomsRequired ?? "") + " " + pluralize(room?.totalRoomsRequired, "Room") || pluralize(1, "Room")
                                                }
                                            </>)

                                    }
                                </p>
                            </div>
                            <div>
                                <p className='para-sm text-center'>{(taxRate) ? taxRate + `% tax extra` : ""}</p>
                                {/* <p className='text-center italic text-xs text-red-600'>With complimentary breakfast</p> */}
                                <p className='text-center italic text-xs text-red-600'></p>
                            </div>
                        </div>
                        <div className='flex items-center justify-between  gap-5'>
                            <Link href={`/room/${room?.slug}`} onClick={() => setBookingDetails(bookingDetails)} >
                                <Button variant='outlined' >View Details</Button>
                            </Link>

                            {!taxRate ?

                                (<Button disabled={true} className='bg-primary cursor-not-allowed!'>Book Now</Button>) :

                                (<Link href={`/room/${room?.slug}`} onClick={() => setBookingDetails(bookingDetails)}>
                                    <Button className='bg-primary'>Book Now</Button>
                                </Link>)
                            }
                        </div>
                    </div>
                </div>
            </CardBody>
        </Card>
    );
}
