'use client';
import { Card, CardBody, Button } from "@/components/common/UI-Element";
import api from "@/utils/apiRequest";
import { useState } from "react";
import { useForm } from "react-hook-form";

const ContactUsContent = () => {

    const [loading, setLoading] = useState(false)
    const [msg, setMsg] = useState("");     //when msg send state will be true to indicate the user that msg has been sent.
    const { register, handleSubmit, reset, formState: { errors } } = useForm({
        values: {
            name: "",
            email: "",
            phone: "",
            subject: "",
            message: ""
        }
    });

    const hanldeQuerySubmit = async (data: any) => {
        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            console.log("Invalid email address");
            setMsg("Invalid email address")
            return; // Stop submission if email is invalid
        }

        try {
            setLoading(true);

            // Use a different name for the response to avoid conflicts with the input data
            const response = await api.post("/query", { ...data });

            if (response.data?.success) {
                setMsg("Message sent Successfully")
            }

            reset(); // Reset the form fields after successful submission

        } catch (error: any) {
            console.log(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            className='section contact-us-sention relative bg-cover bg-center'
            style={{ backgroundImage: "url('images/contact-us-banner.jpg')" }}
        >
            <div className="absolute inset-0 bg-black opacity-40"></div>
            <div className="wrapper relative z-10">

                <div className='grid sm:grid-cols-2 gap-5 '>

                    <div className='exclation-matrix flex flex-col gap-5 mt-5'>
                        <h1 className='heading-secoundary !text-white'>Need Help?</h1>
                        <p className='para-sm mt-2 !text-white'>We are happy to assist you! Feel free to write to us or call us.</p>

                        <div className='mt-5 flex flex-col gap-2'>
                            <h3 className='heading-sm !text-white '>Level 1 Support:</h3>
                            {/* <p className='para-sm'>Name: Karishma Malhotra</p> */}
                            <p className='para-sm !text-white '>Email: support@annekaaheights.com</p>
                            <p className='para-sm !text-white'>Phone: +91 9997000604, 8272050191</p>
                        </div>
                        <div className='mt-5 flex flex-col gap-2'>
                            <h3 className='heading-sm !text-white'>Level 2 Support:</h3>
                            {/* <p className='para-sm'>Name: Dr. J.C Chaudhry</p> */}
                            <p className='para-sm !text-white'>Email: contact@annekaaheights.com</p>
                            <p className='para-sm !text-white'>Phone: +91 9311707011</p>
                        </div>
                        {/* <div className='mt-5 flex flex-col gap-2'>
                            <h3 className='heading-sm'>Level 3:</h3>
                            <p className='para-sm'>Name: Karishma Malhotra</p>
                            <p className='para-sm'>Email: support@chaardham.in</p>
                            <p className='para-sm'>Phone: 99XXXXXXX09</p>
                        </div> */}

                    </div>
                    <div className='form-container'>

                        <Card className='col-span-3 md:col-span-2 sm:p-5 bg-[#f1f1f1]!'>
                            <CardBody>
                                <h2 className='heading-md'>Write to us</h2>
                                <p className='para-sm'>Please fill out the form below, and we will get back to you shortly. </p>
                                <hr className='h-[2px] bg-gray-400 my-5' />
                                <form className="form flex flex-col gap-5 mt-10" onSubmit={handleSubmit(hanldeQuerySubmit)}>

                                    <div className='flex gap-2'>
                                        <input type="text" placeholder='Name' className='py-2 px-5 rounded-xl outline-none w-full bg-[#ffffff] ' {...register("name", { required: true })} />
                                        <input type="email" placeholder='Email' className='py-2 px-5 rounded-xl outline-none w-full bg-[#ffffff]'  {...register("email", { required: true })} />
                                    </div>
                                    {/* <div>
                                    </div> */}
                                    <div className='flex gap-2'>
                                        <input type="text" placeholder='Phone' pattern="/^\+?[1-9]\d{1,14}$/" className='py-2 px-5 rounded-xl outline-none w-[100%] bg-white' {...register("phone", {
                                            required: "Phone number is required",
                                            pattern: {
                                                value: /^\+?[1-9]\d{1,14}$/,
                                                message: "Invalid phone number",
                                            },
                                        })} />

                                        <input type="text" placeholder='Subject' className='py-2 px-5 rounded-xl outline-none w-[100%] bg-[#ffffff]' {...register("subject", { required: true })} />
                                    </div>
                                    <div>
                                        <textarea id="" className='w-full rounded-xl py-2 px-5 outline-none h-[10rem] bg-[#ffffff]' placeholder='Your Message'  {...register("message", { required: true })} />
                                    </div>

                                    <div className='text-center'>
                                        <Button className='bg-primary m-auto align-middle' loading={loading} onClick={handleSubmit(hanldeQuerySubmit)} >Send Message Now</Button>
                                    </div>
                                    {
                                        (errors.name || errors.email || errors.subject || errors.message) && (

                                            <span className='text-red-500'>All Fields are requried.</span>

                                        )
                                    }

                                    {
                                        msg && (

                                            <span className='text-green-500'>{msg}</span>
                                        )
                                    }
                                </form>
                            </CardBody>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ContactUsContent