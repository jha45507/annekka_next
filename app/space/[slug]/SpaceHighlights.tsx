import Img from '@/components/Image'
import React from 'react'

const SpaceHighlights = ({ features, hallSize,minCapacity,maxCapacity}: any) => {
    return (
        <div className='wrapper'>

            <div className=' mt-10'>
                <h2 className='heading-sm'>Main Highlights</h2>
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mt-5'>

                    {
                        features?.map((feature: any, i: number) => {
                            return (

                                <p key={i} className='para-sm flex items-center gap-2'>
                                    <Img src="/images/check.png" alt="" className='w-5' />
                                    {feature}
                                </p>
                            )
                        })
                    }
                </div>

                <div className='grid sm:grid-cols-2 md:grid-cols-4 my-24'>
                    <div className='border-4 border-primary w-[200px] h-[200px] rotate-45 m-auto'>
                        <div className='w-full h-full -rotate-45 flex gap-2 flex-col justify-center items-center '>
                            <Img src="/logo/icon.png" alt="" width={25} />
                            <h2 className='heading-sm'>{hallSize} Sq.ft. </h2>
                            <p className='para-sm'>Space Size</p>
                        </div>
                    </div>
                    <div className='border-4 border-primary w-[200px] h-[200px] rotate-45 m-auto'>
                        <div className='w-full h-full -rotate-45 flex gap-2 flex-col justify-center items-center '>
                            <Img src="/logo/icon.png" alt="" width={25} />
                            <h2 className='heading-sm'>{minCapacity}-{maxCapacity}</h2>
                            <p className='para-sm'>Guest Capacity</p>
                        </div>
                    </div>
                    <div className='border-4 border-primary w-[200px] h-[200px] rotate-45 m-auto'>
                        <div className='w-full h-full -rotate-45 flex gap-2 flex-col justify-center items-center '>
                            <Img src="/logo/icon.png" alt="" width={25} />
                            <h2 className='heading-sm'>Catering</h2>
                            <p className='para-sm'>Service Available</p>
                        </div>
                    </div>
                    <div className='border-4 border-primary w-[200px] h-[200px] rotate-45 m-auto'>
                        <div className='w-full h-full -rotate-45 flex gap-2 flex-col justify-center items-center '>
                            <Img src="/logo/icon.png" alt="" width={25} />
                            <h2 className='heading-sm'> Parking </h2>
                            <p className='para-sm'>Available</p>
                        </div>
                    </div>
                  

                </div>
            </div>


        </div>
    )
}

export default SpaceHighlights