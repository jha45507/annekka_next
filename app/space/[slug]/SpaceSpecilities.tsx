import Img from "@/components/Image"

const SpaceSpecilities = () => {

    const specialities = [

        {
            title:"Serene ambiance",
            imageUrl:""
        },
        {
            title:"Quiet and calm",
            imageUrl:""
        },
        {
            title:"Inspiring art",
            imageUrl:""
        },
        {
            title:"Space",
            imageUrl:""
        },

    ]
  return (
    <div className='wrapper'>

        <div className='mt-10'>

            {/* <h2 className='heading'>Specialities</h2> */}

            <div className='grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-10 mt-10'>

                {specialities?.map((item,i)=>{
                    return <div key={i}>
                        <Img src={`/images/hall/sp${i}.webp`} alt=""  className='h-[150px]'/>
                        <p className='para-sm text-sm text-center mt-2'>{item.title}</p>
                    </div>
                })}

            </div>

        </div>
    </div>
  )
}

export default SpaceSpecilities