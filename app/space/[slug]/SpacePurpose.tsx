import Img from "@/components/Image"

const SpacePurpose = ({ hallName,functions }: any) => {

    // console.log(functions)
    return (
        <div className='wrapper'>
            <div className='mt-10'>
                <h2 className='heading-sm !text-left'>{hallName} can be used for</h2>
                <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 mt-5 gap-1'>
                    {
                        functions?.map((item: any, i: number) => {
                            return <div key={i} className='para-sm p-3 flex flex-row  items-center gap-2'>
                                <Img src="/logo/icon.png" alt="" width={15} />
                                <p className=''>{item}</p>

                            </div>
                        })
                    }
                    <div className='para-sm p-3 flex flex-row  items-center gap-5'>
                    {/* <img src="/logo/icon.png" alt="" width={15} />
                    <p className=''>{"many more"}</p> */}
                    </div>
                </div>
            </div>

        </div>
    )
}

export default SpacePurpose