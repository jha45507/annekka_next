"use client"
import { useEffect, useState, useMemo } from 'react'
// import SpaceCard from './SpaceCard'
import { useApi } from '../../utils/apiRequest'
import { FaCheck } from 'react-icons/fa'
import BannerPrimary from './BannerPrimary'
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';

// import required modules
import { Autoplay, FreeMode, Navigation, Thumbs } from 'swiper/modules';
import publicAssets from '@/utils/publicApi'
import Link from 'next/link'
import { Card, CardBody, Button } from './UI-Element'
import { formatNumber } from '@/utils/formatNumber'
import { useSpaceBookingStore } from '@/context/spaceBookingStore'

export default function BookSpaceComponent() {
    const url = `/space?site=annekaa&limit=30`
    const { data, isLoading, isError } = useApi(url)
    const [spaceData, SetSpaceData] = useState([])

    useEffect(() => {
        if (data?.success) {
            SetSpaceData(data?.data?.spaces);
        }
    }, [data]);

    return (
        <>
            <BannerPrimary url={'/images/hall/vrindavan-banquet-halls.jpg'} alt={"Wedding and Reception banquet halls in Vrindavan"} phoneUrl={'/images/hall/vrindavan-banquet-halls.jpg'} />
            <div className='section'>
                <div className="wrapper">
                    <h2 className='heading'>Book Space</h2>
                    {spaceData?.map((item, i) => { return <SpaceCard key={i} data={item} /> })}
                </div>
            </div>
        </>
    )
}

const SpaceCard = ({ data }: any) => {
    const assetUrl = publicAssets;
    const [thumbsSwiper, setThumbsSwiper] = useState<any>(null);
    const domain = publicAssets;

    const roomImages = useMemo(() => data?.images?.slice(0, 5) || [], [data?.images]);
    const roomImagesAlts = useMemo(() => data?.imageAltTags?.slice(0, 5) || [], [data?.imageAltTags]);

    const roomFeatures = useMemo(() => data?.features?.slice(0, 5) || [], [data?.features]);

        const setBookingDetails = useSpaceBookingStore(
            (state) => state.setSpaceBookingDetails
        );

    return (
        <>
            <Card className="overflow-hidden group mb-10 p-5 flex-col md:flex-row md:justify-start justify-between">
                <div className='flex md:flex-row gap-3 border w-full md:max-w-[25rem] h-[200px] sm:h-[300px] md:h-[200px]'>
                    <Swiper style={{ '--swiper-navigation-color': '#fff', '--swiper-pagination-color': '#fff' } as any}
                        autoplay={{
                            delay: 3000,
                            disableOnInteraction: false,
                        }}
                        spaceBetween={10}
                        thumbs={{ swiper: thumbsSwiper }}
                        modules={[FreeMode, Thumbs, Autoplay]}
                        className="mySwiper2 h-full"
                    >
                        {
                            roomImages?.map((imgUrl: any, i:number) => {
                                return (
                                    <SwiperSlide key={i}>
                                        <img src={domain + imgUrl} alt={roomImagesAlts[i]} className='h-full w-full' />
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
                                        <img src={domain + imgUrl} className='w-full h-[40px] sm:h-auto md:h-[40px]' />
                                    </SwiperSlide>
                                )
                            })
                        }
                    </Swiper>
                </div>
                <Link  href={`/space/${data?.slug}`} >
                    <div className='flex justify-between flex-col md:flex-row'>
                        <CardBody className='flex flex-col gap-3'>
                            <h2 className='heading-sm'>{data.name}</h2>
                            <ul className='flex gap-3 flex-wrap text-sm'>
                                {
                                    data?.functions?.slice(0, 5)?.map((functionName: any, i:number) => {
                                        return (<li key={i} className='text-sm px-2 '>{functionName}</li>)
                                    })
                                }
                                <li className='text-sm text-primary '>+{data?.functions?.length} more</li>
                            </ul>
                            <div>
                                <div className='flex flex-col gap-2'>
                                    <p className='flex items-center gap-2 font-bold text-green-800 text-xs '>
                                        <FaCheck /> {data?.minCapacity} - {data?.maxCapacity} Guests
                                    </p>
                                    <p className='flex items-center gap-2 font-bold text-green-800 text-xs '>
                                        <FaCheck /> {data?.hallSize} Sq.ft.
                                    </p>
                                </div>
                            </div>
                        </CardBody>
                        <CardBody className='flex flex-row items-center justify-between gap-3 md:justify-center md:flex-col md:w-2/4'>
                            <h2 className='heading-md text-primary! text-center'> ₹{formatNumber(data?.halfDayPrice ? data?.halfDayPrice : data?.fullDayPrice)}</h2>
                            
                            <div className='flex items-center justify-center space-x-1'>
                                {/* <Link href={{pathname: `/space/${data?.slug}`, query: JSON.stringify(data)} }> */}
                                    <Button className='min-w-32.5 bg-primary' onClick={() => setBookingDetails(data)}>View Details</Button>
                                {/* </Link> */}
                                {/* <Link href={{pathname: `/space/${data?.slug}`, query: JSON.stringify(data)}}> */}
                                    <Button className='bg-primary' onClick={() => setBookingDetails(data)}>Book</Button>
                                {/* </Link> */}
                            </div>
                        </CardBody>
                    </div>
                </Link>
            </Card>
        </>
    )
}