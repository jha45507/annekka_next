import Img from '@/components/Image';
import Link from 'next/link';
import React from 'react'
import { HiArrowSmallRight } from "react-icons/hi2";

const FacilityCard = ({facility}: any) => {
    return (
        <Link href={facility.slug} className='border-t-2 border-b-2 px-5 py-8 shadow-md flex flex-col md:flex-row gap-5'>

            <Img src={`/images/facilities/${facility.imgUrl}`} alt={facility.alt} className='md:max-w-[18rem]' />

                <div className='flex flex-col gap-2'>
                    <h2 className='heading-sm'>{facility.title}</h2>
                    <p className='para-sm'>{facility.desc}</p>
                    <HiArrowSmallRight size={30} className='text-gray-700 mt-10 hover:translate-x-3 duration-300' />
                </div>
        </Link>
    )
}

export default FacilityCard