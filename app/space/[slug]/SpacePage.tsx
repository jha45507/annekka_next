'use client';

import PageGallary from "@/app/[slug]/PageGallary";
import HowToReachAnnekka from "@/components/common/HowToReachAnnekka";
import { Button } from "@/components/common/UI-Element";
import api from "@/utils/apiRequest";
import { useState, useEffect } from "react";
import "react-datepicker/dist/react-datepicker.css";
import BookingDrawer from "./BookingDrawer";
import HeroBanner from "./HeroBanner";
import SpaceHighlights from "./SpaceHighlights";
import SpaceContent from "./SpaceContent";
import { useRouter } from "next/navigation";
import SpacePurpose from "./SpacePurpose";


const SpacePage = ({slug}:any) => {
    const url = `/space/slug/${slug}?site=annekaa`
    const [pageData, setPageData] = useState<any>(null);
    const [drawerOpen, setDrawerOpen] = useState<any>(false)

    const navigation = useRouter()

    useEffect(() => {
        getData()
    }, [])

    const toggleDrawer = () => {
        setDrawerOpen(!drawerOpen)
    }

    const getData = async () => {
        const { data } = await api.get(url)
        if (data.success) {
            setPageData(data.data)
        } else {
            navigation.push('/')
        }
    }

    return (
        <div>
            {/* <SpacePageHelmet pageData={pageData} slug={slug} /> */}
            <HeroBanner setDrawerOpen={setDrawerOpen} hall={pageData} />
            <SpaceContent title={pageData?.name} description={pageData?.description} features={pageData?.features} toggleDrawer={toggleDrawer} />
            <SpaceHighlights {...pageData} />

            {/* <SpaceSpecilities /> */}
            <SpacePurpose hallName={pageData?.name} functions={pageData?.functions} />
            {/* <GallaryGrid images={pageData?.images} /> */}
            <PageGallary images={pageData?.images || []} name={pageData?.name} />

            <div className='flex justify-center my-10'>
                <Button className='bg-primary' onClick={toggleDrawer}> Book Space</Button>
            </div>

            <div className='wrapper '>
                <HowToReachAnnekka />
            </div>
            <BookingDrawer drawerOpen={drawerOpen as any} toggleDrawer={toggleDrawer} space={pageData} slots={pageData?.slots} />
        </div>
    )
}

export default SpacePage