'use server'
import Image from 'next/image'
import Link from 'next/link'


export default async function page() {
    return (
        <>
            <div className="w-full">
                <Image
                    src={"/images/investor/annual_returns.png"}
                    alt={"Investor"}
                    className="w-full object-contain"
                    priority
                    width={1000}
                    height={500}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 1600px"
                    loading="eager"
                />
            </div>
            <div className='my-5 space-y-3 ml-10 inline-block'>
                <div>
                    <Link href="/investor/Annual_Return_2025.pdf" target='_blank'>
                        <h5 className='text-lg font-bold text-blue-600 hover:underline'>Annual Return 2025</h5>
                    </Link>
                    <Link href="/investor/Annual_Return_2024.pdf" target='_blank'>
                        <h5 className='text-lg font-bold text-blue-600 hover:underline'>Annual Return 2024</h5>
                    </Link>
                </div>

            </div>
        </>
    )
}
