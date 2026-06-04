import BannerPrimary from '@/components/common/BannerPrimary'
import Chip from '@/components/common/UI-Element/Chip'
import OpenGraph from '@/lib/openGraph';
import TwitterMeta from '@/lib/twitterMata';
import { Metadata, ResolvingMetadata } from 'next'
import { headers } from 'next/headers';
import React from 'react'

/**
 * Generates metadata for the page.
 * @returns {Promise<Metadata>} The promise resolves with metadata for the page.
 */
export async function generateMetadata( parent: ResolvingMetadata): Promise<Metadata> {


    const fullUrl = `${process.env.FRONTEND_URI}/spiritual-show`;

    const parentMeta = await parent
    return{
        title: 'Spiritual Show Offering Enlightening Experiences',
        description: "Experience transformative spiritual shows at Annekaa Heights. Engage in enlightening events that inspire, educate & foster spiritual growth for all attendees.",
        alternates: {
            canonical: fullUrl,
        },

        openGraph: OpenGraph({
            title: 'Spiritual Show Offering Enlightening Experiences',
            description: "Experience transformative spiritual shows at Annekaa Heights. Engage in enlightening events that inspire, educate & foster spiritual growth for all attendees.",

            url: fullUrl,
        }),

        twitter:TwitterMeta({
            title: 'Spiritual Show Offering Enlightening Experiences',
            description: "Experience transformative spiritual shows at Annekaa Heights. Engage in enlightening events that inspire, educate & foster spiritual growth for all attendees.",
        }),

        other: {
            "twitter:url": fullUrl || "https://www.annekaaheights.com",
        }
    }
}

export default function page() {
 
    // <Helmet>
    //     <title>Spiritual Show Offering Enlightening Experiences</title>
    //     <meta name="description" content="Experience transformative spiritual shows at Annekaa Heights. Engage in enlightening events that inspire, educate & foster spiritual growth for all attendees." />
    //     <link rel="canonical" href={window.location.href} />
    //     <meta property="og:url" content={window.location.href} />
    //     <meta name="twitter:url" content={window.location.href} />
    // </Helmet>
    return (
        <div>

            <BannerPrimary url={"/images/spiritualshow/Spiritual show at Annekaa Heights featuring cultural performances.webp"} alt="Spiritual show at Annekaa Heights featuring cultural performances" phoneUrl={"/images/spiritualshow/mHero.jpg"} />
            <div className='wrapper'>

                <div className=' mt-20 '>
                    <h1 className='heading '>Jai Mata Vaishno Devi Ki Movie Show</h1>
                    <p className='para-sm !font-[500] text-center mt-2'> The “Jai Mata Vaishno Devi Ki” Movie unveils the Life History of Mata Vaishno Devi in Tretayug.</p>

                    <div className='flex flex-col items-center justify-center mt-5 gap-2'>
                        <Chip color='red' size='lg' value={"FREE AND OPEN TO ALL"}> </Chip>
                        <p className='para-sm !font-medium text-center'>Entry Timings: : 02:30 pm - 04:00 pm | Time to See: 1.5 Hrs</p>

                        <p className='para-sm  mt-5 text-justify'>
                            <strong>Note:</strong> Shoes/Luggage is not allowed in Auditorium Hall. Please deposit them in the locker/Cloak Room with Paid
                            Tickets (Rs. 50 Each Locker) located in front of the mandir. Please collect your shoes & Luggage back before making
                            exit from temple/Swami Vivekanand Auditorium.
                        </p>
                    </div>

                    <div className='mt-5'>
                        <iframe src="https://www.youtube.com/embed/wP5-tsPXSZs?si=IXH3sYES-PNq-Adn" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen className='aspect-video w-full'></iframe>
                    </div>

                    <div className='mt-5 flex flex-col gap-5'>
                        <p className='para-sm text-justify'>
                            The “Jai Mata Vaishno Devi Ki” Movie is presented by Sh. J. C. Chaudhry and co-produced by Aashish Chaudhry
                            and Aakash Chaudhry. Produced on house-Aerika Cine Works. Directed by Sagar World from the lineage of the
                            late Dr. Ramanand Sagar, namely his son Prem Sagar and grandson, Shiv Sagar, who also wrote the story and
                            screenplay.
                        </p>
                        <p className='para-sm text-justify'>
                            The film unveils the divine love story of Mata Vaishno Devi to Shri Ram in the Tretayug.
                        </p>
                        <p className='para-sm text-justify'>
                            Created by the divine powers of Maa Lakshmi, Maa Saraswati, and Maa Kaali to vanquish the demons of Satyug who infested the earth, Vaishno Devi is born to King Ratnakar and Queen Vijaya.

                        </p>
                        <p className='para-sm text-justify'>
                            From birth, Vaishnavi viewed Rama as a rival since her father always wished for a son like Rama. On the battlefield, Princess Vaishnavi confronts Shri Ram, the prince of Ayodhya. However, Vaishnavi&apos;s love blossoms when she sees Shri Hari Vishnu in the form of Shri Ram.

                        </p>
                        <p className='para-sm text-justify'>
                            Rama instructs Vaishnavi to go to Trikut Parvat and wait for him, dedicating herself to social service while waiting. The story then moves to Dwapar Yug, where she grants boons of victory to the Pandavas and also instructs Hanuman to sit on Arjuna&apos;s chariot.

                        </p>
                        <p className='para-sm text-justify'>
                            In the 13th century, Vaishno Devi reveals her presence at Trikut Mountain to Pandit Shridhar, her Param Bhakt. In the climax, she slays the Tantrik Bhairav.
                            At the end of Kalyug, after a technological war explosion, she meets and merges with the Kalki Avatar of Vishnu, fulfilling her divine love.

                        </p>
                        <p className='para-sm text-justify'>
                            The movie will be shown at Maa Shakti Cinema Hall in Annekaa Heights, Vrindavan, Mathura, Uttar Pradesh, India.
                        </p>


                    </div>
                </div>
            </div>
        </div>
    )
}
