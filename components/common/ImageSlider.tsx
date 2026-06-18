
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';



// import required modules
import { FreeMode, Navigation, Thumbs, Pagination } from 'swiper/modules';
import { useState } from 'react';
import SliderNavigationButton from './SliderNavigationButton';
import ImageLightbox from './ImageLightbox';
import publicAssets from '@/utils/publicApi';
import Img from '../Image';


export default function ImageSlider({ images }: any) {

  //For lightbox
  const [open, setOpen] = useState(false);

  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const domain = publicAssets;

  return (
    <div className='flex w-full overflow-hidden gap-5 h-[220px] md:h-[300px] lg:h-[400px]'>

      <Swiper
        pagination={{
          type: 'fraction',
        }}
        slidesPerView={1}
        thumbs={{ swiper: thumbsSwiper }}
        modules={[Pagination, Thumbs]}
        className="mySwiper w-full border border-silver-500 overflow-hidden h-full z-0 relative"
      >
        {
          images?.map((image: any, i:number) => {
            return <SwiperSlide className=' !z-0 ' key={i}><Img src={domain + image} alt={"venue-img"} className='h-full  w-full z-0' /></SwiperSlide>
          })
        }

        <SliderNavigationButton direction={"left"} />
        <SliderNavigationButton direction={"right"} />

        <span className='cursor-pointer flex items-center gap-2 z-30 absolute left-4 bottom-4 p-1 px-2 text-sm md:text-md text-white font-bold border-4  border-primary bg-primary hover:opacity-90 transition-all rounded-sm ' onClick={e => setOpen(true)} >
          <img src="/images/gallery.png" alt="" className='w-5 h-5' />
          Show Gallary
        </span>

      </Swiper>

      <Swiper
        direction={'vertical'}
        onSwiper={setThumbsSwiper as any}
        spaceBetween={10}
        slidesPerView={4}
        freeMode={true}
        watchSlidesProgress={true}
        modules={[FreeMode, Navigation, Thumbs]}
        className="mySwiper !hidden lg:!block relative min-w-[150px] max-w-[200px] "
      >
        {
          images?.map((image: any, i: number) => {
            return <SwiperSlide className=' !z-0 w-full' key={i}><Img src={domain + image} alt={"venue-img"} className=' min-w-full h-full z-0' /></SwiperSlide>
          })
        }

      </Swiper>

      <ImageLightbox open={open} setOpen={setOpen} images={images?.map((img:any)=>{return {url:domain + img}})} />

    </div>
  );
}

