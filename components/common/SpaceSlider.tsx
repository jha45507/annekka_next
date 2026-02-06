"use client"
import React, { useEffect, useState } from 'react'

import SpaceCard from './SpaceCard'
import { useApi } from '../../utils/apiRequest'

const SpaceSlider = () => {

    const url = `/space?site=annekaa&limit=30`
    const { data, isLoading, isError } = useApi(url)
    const [spaceData,SetSpaceData] = useState([])

    
    useEffect(() => {

        if (data?.success) {

            SetSpaceData(data?.data?.spaces);

        }

    }, [data]);

    // console.log(spaceData)




    return (
        <div className='section'>
            <div className="wrapper">

                <div className="">
                    <h2 className='heading'>Book Space  </h2>
                    <div className='grid sm:grid-cols-2 md:grid-cols-3 mt-5 gap-5'>
                        {
                            spaceData?.map((item, i) => {
                                return <SpaceCard key={i} data={item} />
                            })
                        }
                    </div>

                    {/* <div className='mt-10 flex justify-center '>
                        <Link to="/online-services">
                            <Button variant='outlined' className='text-primary border-primary'>View All</Button>
                        </Link>
                    </div> */}
                </div>

            </div>
        </div>
    )
}

export default SpaceSlider