
'use client';
import ImageLightbox from '@/components/common/ImageLightbox';
import Img from '@/components/Image';
import React, { useState } from 'react'




const Gallary = () => {

    const [open, setOpen] = useState(false);
    const [index, setIndex] = useState(0);

    const images = [
        { url: "/images/gallary/annekaa-heights-reception.jpg", alt: "Reception desk at Annekaa Heights",title: "Reception", },
        { url: "/images/gallary/annekaa-heights-lobbies.jpg", alt: "lobbies at Annekaa Heights guest house",title: "Lobbies" },
        { url: "/images/rooms-balcony-annekaa-heights.webp", alt: "View from room balcony",title: "Balcony & lounge areas",  },
        { url: "/images/gallary/annekaa-heights-resturant.png", alt: "Dine in your satvik cuisine at Annekaa Heights", title: "Restaurants hall", },
        { url: "/images/gallary/Vrinda-Rasoi.jpg", alt: "Kitchen that prepares not just food", title: "Vrinda Rasoi", },
        { url: "/images/gallary/yoga-hall-annekaa-heights.jpg", alt: "Room that helps your rest, reflect and relax", title: "Kailash Yoga hall", },
        { url: "/images/gallary/meditate-in-vrindavan.jpg", alt: "Meditate in Vrindavan's, Annekaa Height Guest House", title: "Shankar Meditation Hall",  },
        { url: "/images/gallary/swami-vivekanand-auditorium-vrindavan.jpg", alt: "Watch Maa Vaishno Devi movie at Annekaa Heights", title: "Swami Vivekanand Auditorium",},
        { url: "/images/gallary/hall-for-your-spiritual-events.jpg", alt: "Host your Jagran and Kirtan adjacent to Chaar Dham temple", title: "Saraswati Spiritual Hall",},
        { url: "/images/gallary/welcome-room-annekaa-heights.jpg", alt: "Welcome Space for VIP's ",  title: "VIP Guest Welcoming place",  },
        { url: "/images/gallary/shanti-retiring-rooms-annekaa-heights.jpg", alt: "Retiring rooms for Guests at Annekaa Heights, Vrindavan",  title: "Shanti Retiring Rooms",  },
        { url: "/images/gallary/annekaa-heights-parking-facility.jpg", alt: "Secure parking facility for your hassle free stay at Annekaa Heights", title: "Parking Space", },
        
    ];


    const openImageLightbox = (index: any) => {
        setIndex(index);
        setOpen(true)
    }


    return (
        <div className='section'>
            <div className='wrapper'>
                <h2 className='heading'>Interior View</h2>

                <div className="gallery grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-10 mt-10">
                    {images.map((image, index) => (
                        <div className="gallery-clm relative group cursor-pointer" key={index} onClick={e => openImageLightbox(index)} >

                            <Img src={image.url} alt={image.alt} className="gallery-img w-full h-full object-cover rounded-lg" />
                            <p className='text-center mt-1 para-sm'>{image?.title}</p>

                        </div>
                    ))}
                </div>
           

                {/* <Image Lightbox */}
                <ImageLightbox open={open} setOpen={setOpen} images={images} index={index} />

            </div>
        </div>
    )
}

export default Gallary