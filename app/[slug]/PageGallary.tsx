import Img from "@/components/Image";
import publicAssets from "@/utils/publicApi";

const PageGallary = ({ images }: any) => {
    // console.log(images)

    const assetUrl = publicAssets;

    return (

        <div className='wrapper '>
            <div className='mt-20 grid sm:grid-cols-2 md:grid-cols-4 gap-5'>

                {
                    images?.map((imageURL: any) => {
                        return <Img key={imageURL} src={assetUrl + imageURL} alt="" />
                    })
                }
            </div>

        </div>
    )
}

export default PageGallary