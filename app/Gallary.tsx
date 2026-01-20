
'use client';
import ImageLightbox from '@/components/common/ImageLightbox';
import React, { useState } from 'react'




const Gallary = () => {

    const [open, setOpen] = useState(false);
    const [index, setIndex] = useState(0);

    const images = [
        { url: "images/gallary/reception.jpg", alt: "Gallery Image 1",title: "Reception", },
        { url: "images/gallary/lobby.jpg", alt: "Gallery Image 2",title: "Lobbies" },
        { url: "images/balcony.webp", alt: "Gallery Image 3",title: "Balcony & lounge areas",  },
        { url: "images/gallary/restaurant.png", title: "Restaurants hall", },
        { url: "images/gallary/virindaRasoi.jpg",title: "Vrinda Rasoi", },
        { url: "images/gallary/yoga.jpg", title: "Kailash Yoga hall", },
        { url: "images/gallary/meditation.jpg",title: "Shankar Meditation Hall",  },
        { url: "images/gallary/auditorium.jpg", title: "Swami Vivekanand Auditorium",},
        { url: "images/gallary/spiritualhall.jpg",  title: "Saraswati Spiritual Hall",},
        { url: "images/gallary/welcome-place.jpg",  title: "VIP Guest Welcoming place",  },
        { url: "images/gallary/retireingroom.jpg",  title: "Shanti Retiring Rooms",  },
        { url: "images/gallary/parking.jpg", title: "Parking Space", },
        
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

                            <img src={image.url} alt={image.alt} className="gallery-img w-full h-full object-cover rounded-lg" />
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