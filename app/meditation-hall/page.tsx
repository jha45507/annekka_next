import BannerPrimary from '@/components/common/BannerPrimary'
import { ResolvingMetadata, Metadata } from 'next';
import { headers } from 'next/headers';
import React from 'react'

{/* <Helmet>
        <title>Meditation Hall Provides a Quiet Space for Reflection</title>
        <meta name="description" content="Discover the serenity of our Meditation Hall at Annekaa Heights. It provides a perfect setting for deep meditation, helping you reconnect with your inner self." />
        <link rel="canonical" href={window.location.href} />
        <meta property="og:url" content={window.location.href} />
        <meta name="twitter:url" content={window.location.href} />
      </Helmet> */}

export async function generateMetadata( { params  }: any,  parent: ResolvingMetadata): Promise<Metadata> {

  const h = await headers();
  const fullUrl = h.get("x-full-url");

  const parentMeta = await parent
  
  return {
    title: 'Meditation Hall Provides a Quiet Space for Reflection',
    description: "Discover the serenity of our Meditation Hall at Annekaa Heights. It provides a perfect setting for deep meditation, helping you reconnect with your inner self.",
    alternates: {
      canonical: fullUrl,
    },

     openGraph: {
      ...parentMeta?.openGraph,
      url: fullUrl || "https://www.annekaaheights.com",
    },

    twitter: {
      card: "summary_large_image",
      title: 'Meditation Hall Provides a Quiet Space for Reflection',
      description: "Discover the serenity of our Meditation Hall at Annekaa Heights. It provides a perfect setting for deep meditation, helping you reconnect with your inner self.",
    },
  }
}

export default function page() {
   const facilities = [
    {
      title: "Reduces stress and anxiety",
      desc: "Meditation helps calm the mind and body, reducing stress hormones like corsol."
    },
    {
      title: "Improved sleep",
      desc: "Regular meditation can lead to beer sleep quality, duraon, and depth."
    },
    {
      title: "Increased focus and concentration",
      desc: "Meditation improves aenon and mental clarity, making it easier to stay focused."
    },
    {
      title: "Boosted mood",
      desc: "Meditation can increase the producon of neurotransmiers like serotonin, which helps alleviate depression and anxiety."
    },
    {
      title: "Enhanced self-awareness",
      desc: "Meditation helps develop a greater understanding of yourself, your thoughts, and your emoons."
    },
    {
      title: " Improves emotional regulation",
      desc: "Meditation teaches you to manage emoons and respond to challenging."
    },
    {
      title: " Strengthens relationships",
      desc: "By being more present and aware, Meditation can improve interpersonal connecons and relaonships."
    },
    {
      title: "Improved physical health",
      desc: "Meditation has been linked to lower blood pressure, reduced chronic pain, and a stronger immune system."
    },
    {
      title: "Increased gray matter in the brain",
      desc: "Meditationcan lead to increased gray maer in areas of the brain associated with aenon, emoon regulaon, and memory."
    },

  ]


  return (
    <div>

      {/* <Helmet>
        <title>Meditation Hall Provides a Quiet Space for Reflection</title>
        <meta name="description" content="Discover the serenity of our Meditation Hall at Annekaa Heights. It provides a perfect setting for deep meditation, helping you reconnect with your inner self." />
        <link rel="canonical" href={window.location.href} />
        <meta property="og:url" content={window.location.href} />
        <meta name="twitter:url" content={window.location.href} />
      </Helmet> */}

      <BannerPrimary url={"/images/meditation/hero.webp"} phoneUrl={"/images/meditation/mHero.jpg"} />


      <div className='wrapper'>

        <div className=' mt-20 '>
          <h1 className='heading '>Shankar Meditation Hall</h1>
          <div className='flex flex-col lg:flex-row gap-5 mt-10'>
            <img src="/images/meditation/card.webp" alt="" />

            <div>
              <p className='para text-justify'>
                The Shankar Meditation Hall inside Annekaa Heights is a place where anyone can find peace and mindfulness; the hall is the ideal place for people who are into self-discovery. The hall is thoughtfully designed to provide a tranquil space for people to do deep meditation and spiritual growth. This sacred hall resonates with divine energy, making it a perfect retreat for devotees and seekers. The Shankar meditation hall helps you to seek profound spiritual connection and offers a transformative experience through guided meditation, silent retreats, and sacred chanting.

              </p>
            </div>

          </div>
        </div>

        <div className='mt-20'>

          <h2 className='heading'>Meditation Sessions & Benefits</h2>
          <p className='para-sm !font-[500] text-center mt-2'>Meditation is a powerful practice that involves training your mind to focus, relax, and become more aware of your thoughts, emotions, and bodily sensations.
          </p>

          <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 mt-10'>
            {facilities?.map((facility, i) => {
              return <div key={i} className='shadow p-1 rounded-sm'>
                <img src={`/images/meditation/${i + 1}.webp`} alt="" className='w-full' />
                <p className='para-sm text-center mt-1'>{facility.title}</p>
              </div>
            })}
          </div>
        </div>

      </div>

    </div>
  )
}
