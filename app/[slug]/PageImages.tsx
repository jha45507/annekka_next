import Img from "@/components/Image";
import publicAssets from "@/utils/publicApi";

const PageImages = ({ images }: any) => {

    const assetUrl = publicAssets;

    return (
        <div className=' wrapper'>
            <div className='  grid grid-cols gap-5 mt-10 '>
                {
                    images?.slice(0, 1)?.map((url: any, i:number) => {

                        return <Img key={i} src={assetUrl + url} alt="" className='w-full border-4 md:max-w-[50%]  ' priority   />
                    })
                }

            </div>
        </div>
    )
}

export default PageImages