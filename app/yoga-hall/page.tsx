import BannerPrimary from '@/components/common/BannerPrimary'
import Img from '@/components/Image';



export default function page() {
  const heading = [
    "Enhanced self-awareness",
    "Improved sleep",
    "Increased focus and concentration",
    "Reduces stress and anxiety",
    "Boosted mood",
    "Improved emotional regulation",
    "Improved physical health",
    "Better relationships",
    "Increased gray matter",
    "Better Posture",
  ]

  const facilities = [
    "Meditation helps develop a greater understanding of yourself, your thoughts, and your emotions.",
    "Regular meditation can lead to better sleep quality, duration, and depth.",
    "Meditation improves attention and mental clarity, making it easier to stay focused.",
    "Meditation helps calm the mind and body, reducing stress hormones like cortisol",
    "Meditation can increase the production of neurotransmitters like serotonin, which helps alleviate depression and anxiety.",
    "Meditation teaches vou to manage emotions and respond to challenging situations more effectively",
    "Improved physical health Meditation has been linked to lower blood pressure, reduced chronic paln,and a stronger immune system.",
    "Better relationships By being more present and aware, meditation can improve Interpersonal connections and relationships.",
    "Increased gray matter Meditation can lead to increased gray matter in areas of the brain associated with attention, emotion regulation, and memory.",
    "Yoga helps to get better body posture for well-being",
  ]

  const imgPath = [
    "/images/yoga/enhanced-self-awareness.webp",
    "/images/yoga/improved-sleep.webp",
    "/images/yoga/increased-focus-and-concentration.webp",
    "/images/yoga/reduced-stress-and-anxiety.webp",
    "/images/yoga/boosted-mood.webp",
    "/images/yoga/improved-emotional-regulation.webp",
    "/images/yoga/improved-physical-health.webp",
    "/images/yoga/better-relationships.webp",
    "/images/yoga/increased-gray-matter.webp",
    "/images/yoga/better-posture.webp",
  ];

  const imgAlts = [
    "Enhance your self awarness with the help of Yoga",
    "How yoga helps you to improve your sleep",
    "Do yoga at Annekaa Heights to focus and learn concentration ",
    "Learn how yoga helps you to reduce stress and anxiety",
    "Boost and uplift your mood with Yoga at Annekaa Heights",
    "Yoga teaches you to respond to challenging emotional situations",
    "Learn how you can lower your blood pressure with Yoga",
    "By being present, how yoga helps to better relationships",
    "Increase gray matter with Yoga ",
    "How yoga helps you with good body posture",
  ];

  return (
    <div>
      <BannerPrimary url={"/images/yoga/Kailash-Yoga-Hall.webp"} alt="Balance your mind, body and spirit through yoga" phoneUrl={"/images/yoga/mHero.jpg"} />
      <div className='wrapper'>
        <div className=' mt-20 '>
          <h1 className='heading '>Kailash Yoga Hall</h1>
          <div className='flex flex-col lg:flex-row gap-5 mt-10 justify-center items-center'>
            <Img src="/images/yoga/Kailash-Yoga-Hall.webp" alt="Hall build speically for guest to enjoy free yoga sessions" className='max-w-[30rem]' />
            <div>
              <p className='para text-justify'>
                The Yoga Hall inside Annekaa Heights is not just a place for yoga but a heaven for seekers of holistic well-being. Providing a well-equipped and serene place for practising yoga, this place is surrounded by the spiritual ambiance of Chaar Dhaam; and this spacious hall invites guests to connect visitors with their mind, body, and soul through traditional yoga sessions, pranayama, and wellness workshops. Whether a person is a new joinee or an advanced practitioner, the Yoga Hall at the Annekaa Heights provides the ideal surroundings to restore balance, rejuvenate, and embrace a better and healthier lifestyle amidst the spiritual vibrations of Vrindavan.
              </p>
            </div>
          </div>
        </div>
        <div className='mt-20'>
          <h2 className='heading'>Yoga Sessions</h2>
          <p className='para-sm !font-[500] text-center mt-2'>Meditation has numerous benifits, including:</p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 mt-10">
            {facilities.map((text, i) => (
              <div key={i} className="shadow p-3 rounded-md">
                <Img src={imgPath[i]} alt={imgAlts[i]} className="w-full h-32 object-cover rounded" />
                <h3 className="font-semibold text-center mt-2 text-lg">{heading[i]}</h3>
                <p className="para-sm text-center mt-1">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
