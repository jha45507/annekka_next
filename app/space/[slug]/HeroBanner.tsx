import React from 'react'
import { Button } from '@/components/common/UI-Element';
import publicAssets from '@/utils/publicApi';
import { formatNumber } from '@/utils/formatNumber';



const HeroBanner = ({ setDrawerOpen, hall }: any) => {
    const assetUrl = publicAssets;
    const bannerUrl = encodeURI(`${assetUrl}${hall?.headerBanner}`);

    return (
        <div className={`w-full h-[60vh] sm:h-[70vh] md:h-[80vh] lg:h-[90vh] bg-center flex justify-center sm:justify-end items-center bg-no-repeat`} style={{ backgroundImage: `url(${bannerUrl})`, backgroundSize: 'cover' }}>
            <div className='relative w-[80%] sm:w-[50%] md:w-[50%] lg:w-[30%] border p-5 bg-white opacity-90 sm:mr-20'>
                <h2 className='text-black heading-sm'>Book {hall?.name}</h2>
                <div className='flex flex-col gap-3 mt-5'>
                    {
                        hall?.fullDayPrice ? (
                            <div className='flex items-center justify-between '>
                                <p className='flex flex-col'>
                                    <span className='font-medium text-lg '>Price  :</span>
                                    {/* <span className='font-medium text-lg '>Full Day Price  :</span> */}
                                    <span className='text-sm '>{!hall?.halfDayPrice ? '8 Hours' : '4 Hours'} </span>
                                </p>
                                <div>
                                    <p className='para !font-medium !text-black'> ₹{formatNumber(!hall?.halfDayPrice ? hall?.fullDayPrice : hall?.halfDayPrice)}</p>
                                    <span className='text-sm '>+18% GST</span>
                                </div>
                            </div>
                        ) : null
                    }
                    <Button className='bg-primary' onClick={e => setDrawerOpen(true)}>Check Availibility</Button>
                </div>
            </div>
        </div>
    )
}

export default HeroBanner