// imgage url /images/herobanner/1.jpg upto to 7.jpg

'use client';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectFade, Navigation, Pagination, A11y, Autoplay, Mousewheel, Thumbs } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import 'swiper/css/effect-fade';
import SliderNavigationButton from '@/components/common/SliderNavigationButton';
import Link from 'next/link';

export default function HeroSlider() {
    const images = [
        '/images/herobanner/2.jpg',
        '/images/herobanner/1.jpg',
        '/images/herobanner/3.jpg',
        '/images/hall/space_banner.jpg'
    ];

    const mImages = [
        '/images/herobanner/m1.jpg',
        '/images/herobanner/m2.jpg',
        '/images/herobanner/m3.jpg',
        // '/images/hall/space_banner.jpg'
    ];

    return (
        <>
            {/* For big screen */}
            <div className='hidden md:block'>
                <Swiper
                    modules={[Navigation, Pagination, A11y, Autoplay, Mousewheel, Thumbs]}
                    spaceBetween={0}
                    slidesPerView={1}
                    autoplay={{ delay: 8000 }}
                    loop={true}
                    pagination={{ clickable: true, bulletClass: 'swiper-pagination-bullet bg-primary' }}
                    speed={2000} // Increase the transition duration

                >
                    {images.map((image, index) => (
                        <SwiperSlide key={index}>
                            <Link href={image === "/images/hall/space_banner.jpg" ? "/space-booking" : "/rooms"}>
                            {/* <Link to={image === "/images/hall/space_banner.jpg" ? "/space" : "/rooms"}> */}
                                <img className="w-full h-auto object-cover" src={image} alt={`Slide ${index + 1}`} />
                            </Link>
                        </SwiperSlide>
                    ))}

                    <SliderNavigationButton direction={"left"} />
                    <SliderNavigationButton direction={"right"} />
                </Swiper>
            </div>

            <div className='block md:hidden'>
                <Swiper
                    modules={[Navigation, Pagination, A11y, Autoplay, Mousewheel, Thumbs]}
                    spaceBetween={0}
                    slidesPerView={1}
                    autoplay={{ delay: 8000 }}
                    loop={true}
                    pagination={{ clickable: true, bulletClass: 'swiper-pagination-bullet bg-primary' }}
                    speed={2000} // Increase the transition duration

                >
                    {mImages.map((image, index) => (
                        <SwiperSlide key={index}>
                            <img className="w-full h-auto object-cover" src={image} alt={`Slide ${index + 1}`} />
                        </SwiperSlide>
                    ))}

                    <SliderNavigationButton direction={"left"} />
                    <SliderNavigationButton direction={"right"} />
                </Swiper>
            </div>
        </>
    )
}