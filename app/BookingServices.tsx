import Button from '@/components/common/UI-Element/Button'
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
                        <img src="/images/home/stay-near-divine.jpg" alt="stay adjacent to the Chaar Dham Temple Vrindavan" className='rounded-2xl' />
                        <h2 className='heading-sm'>Bhagvani Block</h2>
                        <p className='para-sm text-justify'>
                            It has 90 rooms, of which 26 rooms are on the ground floor, 32 rooms are on the first floor, and 32 rooms are on the second floor. It is designed to accommodate respected guests.

                        </p>
                    </div>

                    <div className='w-full sm:max-w-[25rem]  flex flex-col gap-2'>

                        <img src="/images/home/annekaa-heights-nanak-block.jpg" alt="Nanak Block at Annekaa Heights Guest House" className='rounded-2xl' />
                        <h2 className='heading-sm'>Nanak Block</h2>
                        <p className='para-sm text-justify'>
                            It has 34 rooms and 8 dormitories—10 rooms on the ground floor, 12 rooms and 4 dormitories on the first floor, and 12 rooms and 4 dormitories on the second floor. It is designed to accommodate respected guests.
                        </p>
                    </div>
                </div>

                <div className='other-booking flex justify-evenly mt-10 flex-wrap gap-10'>
                    <div className='flex flex-col justify-center items-center gap-2'>
                        <img src="/images/Join-annekaa-heights-yoga-sessions.webp" alt="Free yoga sessions in Vrindavan" />
                        <h2 className='heading-sm'>Yoga Sessions</h2>
                        <Link href={"/yoga-hall"}>
                            <Button  size={"sm"} className='bg-primary'> Know more</Button>
                        </Link>
                    </div>
                    <div className='flex flex-col justify-center items-center gap-2'>
                        <img src="/images/meditation-hall-at-annekaa-heights.webp" alt="Meditate in the spiritual ambiance of Vrindavan" />
                        <h2 className='heading-sm'>Meditation</h2>
                        <Link href={"/meditation-hall"} >
                            <Button size='sm' className='bg-primary'> Know more</Button>
                        </Link>

                    </div>
                    <div className='flex flex-col justify-center items-center gap-2'>
                        <img src="/images/annekaa-heights-spiritual-show.webp" alt="Experience divine through spiritual show at Annekaa Heights" />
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