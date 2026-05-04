import React from 'react'
import { FaFacebookF, FaInstagram, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from 'react-icons/fa6'
import { AiOutlineYoutube } from "react-icons/ai";
import Link from 'next/link';

const Footer = () => {
    return (
        <section id='footer' className='mt-10 bg-primary text-white py-10 '>

            <div className="wrapper">
   

                   
                <div className="parent-footer-section footer-content grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
                    <div>
                        {/* <h3 className='heading-secoundary !text-white flex gap-2 items-center'> */}
                                <img src="/logo/AHlogoTrans.png" alt="Annekaa Heights Guest House" className='w-[90%] mx-auto sm:mx-0' />
                                {/* <img src="/logo/AHlogo.png" alt="" className='w-[90%]' /> */}

                            {/* </h3> */}
                        <ul className='flex flex-col gap-2 mt-5'>
                            <li className='hover:text-secondary marker:text-yellow-500 '><a href="tel:+919997000603">+91-9997000603, 8272050191</a></li>
                            <li className='hover:text-secondary marker:text-yellow-500 l '><a href="mailto:support@annekaaheights.com">support@annekaaheights.com</a></li>
                            <li className='marker:text-yellow-500 l '>NH-2 & Bhaktivedanta Swami Marg, Vrindavan, Chhatikara, Adjacent to Chaar Dham, Uttar Pradesh - (India) 281121</li>

                        </ul>
                    </div>

                    <div>
                        <h3 className='heading-secoundary  !text-white'>Facilities</h3>
                        <ul className='flex flex-col gap-2 mt-5'>
                            <li className='hover:text-secondary marker:text-yellow-500  l '><Link href="/parking-annekaa">Parking</ Link></li>
                            {/* <li className='hover:text-secondary marker:text-yellow-500  l '><Link href="/yoga-hall">Kailash Yoga Hall</Link></li>
                            <li className='hover:text-secondary marker:text-yellow-500  l '><Link href="/meditation-hall">Shankar Meditation Hall</Link></li> */}
                            <li className='hover:text-secondary marker:text-yellow-500  l '><Link href="/rooms">Room Booking</Link></li>
                            <li className='hover:text-secondary marker:text-yellow-500  l '><Link href="/space-booking">Space Booking</Link></li>
                            <li className='hover:text-secondary marker:text-yellow-500  l '><Link href="/spiritual-show">Spiritual Show</Link></li>
                            <li className='hover:text-secondary marker:text-yellow-500  l '><Link href="/restaurant">Restaurants</Link></li>
                            <li className='hover:text-secondary marker:text-yellow-500  l '><Link target='_' href="https://www.chaardham.in/facilities">Chaar Dham Facilities</Link></li>
                            
                        </ul>
                    </div>

                    <div>
                        <h3 className='heading-secoundary  !text-white'>Information</h3>
                        <ul className='flex flex-col gap-2 mt-5'>
                  
                            <li className='hover:text-secondary marker:text-yellow-500 l '><Link href="/about-us">About us</Link></li>
                            <li className='hover:text-secondary marker:text-yellow-500 l '><Link href="https://www.chaardham.in/how-to-reach-chaardham" target='_blank'>How To Reach</Link></li>
                            <li className='hover:text-secondary marker:text-yellow-500 l '><Link href="/contact-us">Contact us</Link></li>
                            {/* <li className='hover:text-secondary marker:text-yellow-500 l '><Link href="/annekaa-hights">Annekaa Heights</Link></li> */}
                            <li className='hover:text-secondary marker:text-yellow-500 l '> <Link href="https://chaardham.in/">Chaar Dham</Link></li>
                            <li className='hover:text-secondary marker:text-yellow-500  l '><Link target='_' href="/blog">Blog</Link></li>
                            <li className='hover:text-secondary marker:text-yellow-500 l '><Link href="/investor">Investor</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className='heading-secoundary  !text-white'> Quick Links</h3>
                        <ul className='flex flex-col gap-2 mt-5'>
                            {/* <li className='hover:text-secondary marker:text-yellow-500 l '><Link href="/rooms">Room Booking </Link></li> */}
                            <li className='hover:text-secondary marker:text-yellow-500 l '><Link href="/space/swami-vivekanand-auditorium">Swami Vivekanand Auditorium</Link></li>
                            <li className='hover:text-secondary marker:text-yellow-500 l '><Link href="/space/maa-saraswati-spiritual-hall">Saraswati Spiritual Hall</Link></li>
                            <li className='hover:text-secondary marker:text-yellow-500 l '><Link href="/feedback">Feedback</Link></li>
                            {/* <li className='hover:text-secondary marker:text-yellow-500 l '><Link href="/">Gallery</Link></li> */}
                            <div className="flex gap-5 mt-2">
                                <Link className="hover:text-secondary" href={"https://www.facebook.com/annekaaheights"}target="_blank" >   
                                    <FaFacebookF  size={20} />
                                </Link>
                                <Link href={"https://www.instagram.com/annekaaheights/"} target="_blank" >
                                    <FaInstagram className="hover:text-secondary" size={20} />
                                </Link>
                                <Link href={"https://x.com/Annekaa_Heights"} target="_blank" >
                                   <FaXTwitter className="hover:text-secondary" size={20} />
                                </Link>
                                <Link href={"https://youtube.com/@annekaaheights?feature=shared"} target="_blank" >
                                   <AiOutlineYoutube className="hover:text-secondary" size={20} />
                                </Link>
                            </div>
                            {/* <li className='hover:text-secondary marker:text-yellow-500 l '><Link href="/radha-krishna-dham">meditation</Link></li>
                            <li className='hover:text-secondary marker:text-yellow-500 l '><Link href="/shani-dham">Shani Dham</Link></li>
                            <li className='hover:text-secondary marker:text-yellow-500 l '><Link href="/blog">Blog</Link></li> */}

                        </ul>
                    </div>

                </div>
                <div className='mt-10 flex flex-col-reverse md:flex-row justify-center  items-center gap-10'>
                    <p className='!text-white'>©2026 Dhanya Hospitality Pvt. Ltd. | All Rights Reserved.</p>
                    <ul className='flex gap-2'>
                        <li className='hover:text-secondary'>
                            <Link href="/privacy-policy-annekaa">Privacy Policy</Link> |
                        </li>
                        <li className='hover:text-secondary'>
                            <Link href="/terms-conditions-annekaa">Terms & Conditions</Link> |
                        </li>
                        <li className='hover:text-secondary'>
                            <Link href="/refund-policy-annekaa">Refund Policy</Link>
                        </li>
                    </ul>
                </div>

            </div>
        </section>
    )
}

export default Footer