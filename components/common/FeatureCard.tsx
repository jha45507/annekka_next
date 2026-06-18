import publicAssets from "@/utils/publicApi";
import Link from "next/link";
import Img from "../Image";

const FeatureCard = ({slug,pageImages,pageTitle,pageContent}: any) => {

    const assetUrl = publicAssets;
    
    return (
        <Link href={slug ? `/${slug}` : ""} className='shadow flex flex-col md:flex-row  gap-10 p-2'>
            <div className="image min-w-[30%] max-w-[100%] sm:max-w-[50%] md:max-w-[70%]" >
                <Img src={assetUrl+ pageImages[0]} alt='chardham' className="w-full" />
            </div>
            <div className="content">
                <h3 className='heading-md !text-primary'>{pageTitle}</h3>
                <div className='feature-card-description' dangerouslySetInnerHTML={{__html: pageContent?.slice(0,500)}} ></div>
                {/* <Button className='' size='sm'>Read More</Button> */}
            </div>
        </Link>
    )
}


export default FeatureCard