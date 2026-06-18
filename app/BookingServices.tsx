import Button from '@/components/common/UI-Element/Button'
import Img from '@/components/Image'
import Link from 'next/link'

const BookingServices = () => {
    return (
        <div className='section'>
            <div className="wrapper">
                <h1 className=' text-center text-red-500'>Welcome</h1>
                <h1 className='heading '>To Annekaa Heights in Vrindavan, India
                </h1>
                <h1 className='heading '>Experience a peaceful stay with comfort and convenience</h1>

                <p className='para-sm mt-5 text-justify'>
                    We invite you to Annekaa Heights, a serene retreat where you can immerse yourself in the mysticism of Vrindavan. Nestled in a familiar and welcoming environment, our stay is surrounded by ancient temples, yoga, meditation, spiritual practices, and one of the most beautiful gardens in the area.
                </p>

                <div className='niwas flex flex-col sm:flex-row justify-evenly  mt-10 gap-10'>

                    <div className='w-full sm:max-w-[25rem] flex flex-col gap-3'>
                        <Img src="/images/Bhagwani Block.webp" alt="stay adjacent to the Chaar Dham Temple Vrindavan" className='rounded-2xl'  sizes="(max-width: 640px) 100vw, 500px" width={490} height={339} />
                        <h2 className='heading-sm'>Bhagwani Block</h2>
                        <p className='para-sm text-justify'>
                            It has 90 rooms, of which 26 rooms are on the ground floor, 32 rooms are on the first floor, and 32 rooms are on the second floor. It is designed to accommodate respected guests.

                        </p>
                    </div>

                    <div className='w-full sm:max-w-[25rem]  flex flex-col gap-2'>

                        <Img src="/images/Nanak Block.webp" alt="Nanak Block at Annekaa Heights Guest House" className='rounded-2xl'  sizes="(max-width: 640px) 100vw, 500px"  width={490} height={339}  />
                        <h2 className='heading-sm'>Nanak Block</h2>
                        <p className='para-sm text-justify'>
                            It has 34 rooms and 8 dormitories—10 rooms on the ground floor, 12 rooms and 4 dormitories on the first floor, and 12 rooms and 4 dormitories on the second floor. It is designed to accommodate respected guests.
                        </p>
                    </div>
                </div>

                <div className='other-booking flex justify-evenly mt-10 flex-wrap gap-10'>
                    <div className='w-full sm:max-w-[25rem] flex flex-col justify-center items-center gap-3'>
                        <Img src="/images/Yoga Sessions.webp" alt="Free yoga sessions in Vrindavan" className='rounded-2xl'  sizes="(max-width: 640px) 100vw, 500px" width={490} height={339} priority />
                        <h2 className='heading-sm'>Yoga Sessions</h2>
                        <Link href={"/yoga-hall"}>
                            <Button  size={"sm"} className='bg-primary'> Know more</Button>
                        </Link>
                    </div>
                    <div className='w-full sm:max-w-[25rem] flex flex-col justify-center items-center gap-3'>
                        <Img src="/images/Meditate in the spiritual ambiance of Vrindavan.webp" alt="Meditate in the spiritual ambiance of Vrindavan" className='rounded-2xl' width={490} height={339}  sizes="(max-width: 640px) 100vw, 500px" />
                        <h2 className='heading-sm'>Meditation</h2>
                        <Link href={"/meditation-hall"} >
                            <Button size='sm' className='bg-primary'> Know more</Button>
                        </Link>

                    </div>
                    <div className='w-full sm:max-w-[25rem] flex flex-col justify-center items-center gap-3'>
                        <Img src="/images/Experience divine through spiritual show at Annekaa Heights.webp" alt="Experience divine through spiritual show at Annekaa Heights" className='rounded-2xl' width={490} height={339}  sizes="(max-width: 640px) 100vw, 500px" />
                        <h2 className='heading-sm'>Spiritual Show</h2>
                        <Link href={"/spiritual-show"}>
                            <Button size='sm' className='bg-primary' > Know more</Button>
                        </Link>

                    </div>

                </div>
            </div>
        </div>
    )
}

export default BookingServices