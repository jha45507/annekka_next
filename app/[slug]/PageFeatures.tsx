import FeatureCard from "@/components/common/FeatureCard"


const PageFeatures = ({featuresData}: any) => {

//    console.log(featuresData)

    return (
        <section className='mt-20'>
            <div className="wrapper flex flex-col gap-10">
                {
                    featuresData?.map((feature: any, i:number) => {
                        return (<FeatureCard key={i} {...feature} />)
                    })
                }
            </div>
        </section>
    )
}

export default PageFeatures