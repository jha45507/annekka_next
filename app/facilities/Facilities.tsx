'use client';
import React, { useState } from 'react'
import FacilityCard from './FacilityCard'
import Chaardham from '../../components/common/Chaardham'

const Facilities = () => {

    const [showDescription, setShowDescription] = useState(false)

    const facilitiesData = [
        {
            title: "Deluxe Room",
            desc: "On all levels, luxurious décor and high ceilings combine to create a rich environment. A king-size double bed with stunning views of parks, temples, and water bodies has been specially designed to ensure an extravagant and divine stay at Annekaa Heights.",
            imgUrl: "deluxe-room.jpg",
            slug: "/room/deluxe-room",
            alt: "Enjoy Deluxe rooms at Annekaa Heights"
        },
        {
            title: "Super Deluxe Room",
            desc: "Super Deluxe Rooms at Annekaa Heights offer visitors an exceptional experience with spacious interiors and an extra bed. Designed with elegant style on all levels, these rooms provide uninterrupted views of lush green gardens, temples, and divine surroundings.",
            imgUrl: "super-deluxe-room.jpg",
            slug: "/room/super-deluxe-room",
            alt: "Stay with your family in Super Deluxe rooms"
        },
        {
            title: "Suite Room",
            desc: "Suite accommodations on Levels 1 & 2 include a spacious living area and two bedrooms with a divine ambiance. These suites feature king-size double beds, a walk-in closet, and luxurious amenities, offering breathtaking views of the surrounding temples.",
            imgUrl: "suite-room.jpg",
            slug: "/room/suite-room",
            alt: "Suite rooms to make you feel like home"

        },
        {
            title: "Dormitories",
            desc: "A large sleeping hall equipped with several mattresses offers a comfortable stay for groups and pilgrims.",
            imgUrl: "dormitory-room.jpg",
            slug: "/room/dormitory",
            alt: "Budge-friendly dormitories for solo travellers"
        },
        {
            title: "Restaurant",
            desc: "Annekaa Heights provides fine dining restaurants that offer an upscale culinary experience with an elegant ambiance, sophisticated decor, and carefully curated lighting. Expertly prepared dishes made with fresh, seasonal ingredients are served with exceptional hospitality by an attentive and knowledgeable staff.",
            imgUrl: "resturant-annekaa-heights.png",
            slug: "/restaurant",
            alt: "Enjoy satvik dinning at Annekaa Heights resturant"
        },
        {
            title: "Swami Vivekanand Auditorium",
            desc: "Annekaa Heights provides a world-class auditorium in the divine land of Lord Krishna, Vrindavan. The Swami Vivekananda Auditorium is designed for public events, performances, and spiritual gatherings.",
            imgUrl: "swami-vivekanand-auditorium-vrindavan.jpg",
            slug: "/space/swami-vivekanand-auditorium",
            alt: "Watch Maa Vaishno Devi movie at Annekaa Heights"
        },
        {
            title: "Saraswati Spiritual Hall",
            desc: "A spiritual hall is a space designed for spiritual practices, reflection, Mata ki Chawki and growth. It's a sacred environment that fosters a sense of calm, inner peace, and connection to something greater than oneself.",
            imgUrl: "hall-for-your-spiritual-events.jpg",
            slug: "/space/maa-saraswati-spiritual-hall",
            alt: "Host your Jagran and Kirtan adjacent to Chaar Dham temple"
        },
        {
            title: "Kailash Yoga Hall",
            desc: "Yoga unites the body, mind, and spirit, promoting overall health, well-being, and self-awareness.",
            imgUrl: "yoga-hall.jpg",
            slug: "/yoga-hall",
            alt: "Start your Yoga journey at Annekaa Heights"
        },
        {
            title: "Shankar Meditation Hall",
            desc: "Meditation is a powerful practice that involves training your mind to focus, relax, and become more aware of your thoughts, emotions, and bodily sensations.",
            imgUrl: "meditation-hall.png",
            slug: "/meditation-hall",
            alt: "Meditate to begin your balanced life"
        },
        {
            title: "Spiritual Show",
            desc: "“Jai Mata Vaishno Devi Ki” is a spiritual movie that unveils the life history of Mata Vaishno Devi during the Treta Yuga.",
            imgUrl: "spiritual-show.png",
            slug: "/spiritual-show",
            alt: "Watch the journey of Maa Vaishno Devi from her Childhood"
        },
        {
            title: "Parking",
            desc: "A well-planned parking facility within the Chaar Dham temple complex ensures a smooth and convenient experience for devotees and visitors. The Chaar Dham parking area is thoughtfully designed with landscaping and aesthetic appeal",
            imgUrl: "parking.jpg",
            slug: "/parking-annekaa",
            alt: "Park facility to keep your mind free from worrying about your vechile safety"
        },

    ]
    return (
        <>

            <div className="wrapper">
                <div className='mt-10'>

                    <h1 className='heading'>Facilities in Annekaa Heights</h1>
                    <p className='para-sm mt-5 text-center'>
                        Annekaa Heights is a well-managed divine centre that brings positivity, calmness, and divine energy. State-of-the-art equipment adorns its expansive facilities including{showDescription && " Luxurious Rooms, Restaurant, Parks, Temples, Outdoor Track, Nature’s walking Tracks, Meditation Hall, Yoga Hall, Spiritual Show in a world class auditorium, A spiritual hall provides a sacred space for spiritual practices, programs to find inner peace, and connect with divine power” in the sacred land of Lord Krishna, Vrindavan."} <span className='text-[12px] text-primary cursor-pointer' onClick={(e) => setShowDescription(!showDescription)}>{!showDescription && "...."}read {showDescription ? "less" : "more"}</span>
                    </p>
                </div>


                <div className='mt-10 flex flex-col gap-5'>
                    {
                        facilitiesData?.map((facility, i) => {
                            return <FacilityCard key={i} facility={facility} />
                        })
                    }

                </div>

                <div className='mt-10'>
                    <Chaardham />
                </div>
            </div>
        </>
    )
}

export default Facilities