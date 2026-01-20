// some-inner-component.jsx
import { useSwiper } from 'swiper/react';
import { GrNext, GrPrevious } from 'react-icons/gr'



export default function SliderNavigationButton({direction}: any) {
    const swiper = useSwiper();

    return (
            <div className={`absolute flex justify-center items-center top-[50%] ${direction}-0 z-10 cursor-pointer w-[30px] h-[30px] rounded-full shadow border border-primary bg-primary `} onClick={direction==="left"?() => swiper.slidePrev() :() => swiper.slideNext() }>
                {
                    direction==="left"?  <GrPrevious  className='nav-icon text-white' /> :  <GrNext className='nav-icon text-white'/>
                }
                
            </div>
            


    );
}
