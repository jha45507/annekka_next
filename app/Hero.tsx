import Img from '@/components/Image';
import React from 'react'

const Hero = () => {
  return (
    <div className='relative w-full'>
      <Img src="/images/herobanner2.jpg" alt="" className='w-[100%]' />

      {/* <div className='absolute w-full h-full top-0 left-0 right-0 bg-transparent flex justify-center items-start'>
        <img src="/logo/logoTransparent.png" alt="" className='w-[300px] z-10 relative top-2' />
      </div> */}
      {/* <h1 className='absolute z-10 left-[50%] translate-x-[-50%] top-[150px] !text-helper'>Experience Divine Power</h1> */}
    </div>
  )
}

export default Hero;