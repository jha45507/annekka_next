import Link from 'next/link'
import { Button } from './UI-Element'

const Chaardham = () => {

    return (
        <div className='section mt-10'>
            <div className="wrapper">
                <h2 className='heading'>Chaar Dham</h2>

                <div className="dham-container grid grid-cols-2 md:grid-cols-4 mt-10 gap-10">



                    <div className="dham  flex flex-col items-center justify-center gap-3">
                        <img src="/images/chaardham/shiv.jpg" alt="" className='border-2xl border-primary' />
                        <h3>Shiv Dham</h3>
                        <Link href={"https://chaardham.in/shiv-dham"}>
                            <Button size='sm' className='bg-gray-800'> View More</Button>
                        </Link>
                    </div>

                    <div className="dham  flex flex-col items-center justify-center gap-3">
                        <img src="/images/chaardham/mvd.jpg" alt="" className='border-2xl border-primary' />
                        <h3>Maa Vaishno Devi Dham</h3>
                        <Link href={"https://chaardham.in/maa-vaishno-devi-dham"}>
                            <Button size='sm' className='bg-gray-800'> View More</Button>
                        </Link>
                    </div>

                    <div className="dham  flex flex-col items-center justify-center gap-3">
                        <img src="/images/chaardham/radha.jpg" alt="" className='border-2xl border-primary' />
                        <h3>Radha Krishna Dham</h3>
                        <Link href={"https://chaardham.in/radha-krishna-dham"}>
                            <Button size='sm' className='bg-gray-800'> View More</Button>
                        </Link>
                    </div>


                    <div className="dham  flex flex-col items-center justify-center gap-3">
                        <img src="/images/chaardham/shani.jpg" alt="" className='border-2xl border-primary' />
                        <h3>Shani Dham</h3>
                        <Link href={"https://chaardham.in/shani-dham"}>
                            <Button size='sm' className='bg-gray-800'> View More</Button>
                        </Link>
                    </div>

                </div>
            </div>
        </div>


    )
}

export default Chaardham
