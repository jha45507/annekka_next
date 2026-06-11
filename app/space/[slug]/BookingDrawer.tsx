'use client';
import React, { useEffect, useState } from 'react';
import DatePicker from 'react-datepicker';
import { IoClose } from 'react-icons/io5';
import { SlCalender } from 'react-icons/sl';
import 'react-datepicker/dist/react-datepicker.css';
import { IoMdArrowRoundBack } from "react-icons/io";
import api, { authApi, useApi } from '../../../utils/apiRequest';
import { formatDate, formatISODate, formatTime, getDifferenceInDays } from '../../../utils/dateCalculationFunction';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import BackendURI from '@/utils/BackendURI';
import { Button, IconButton, List, ListItem } from '@/components/common/UI-Element';
import Radio from '@/components/common/UI-Element/Radio';
import { openMenu } from '@/context/signupModalSlice';
import { formatNumber } from '@/utils/formatNumber';
import { handlePayment, makePayment } from '@/utils/payment';
import { calculatePercentageAmount } from '@/utils/percentageCal';
import { useSelector, useDispatch } from 'react-redux';
import { disableBookingSlot } from '@/utils/disableBookingSlot';


const TAX_RATE = 18;
const BookingDrawer = ({ drawerOpen, toggleDrawer, space, slots }: any) => {

    

    const user = useSelector((state: any) => state.user)
    const navigate = useRouter();
    const dispatch = useDispatch();


    // const slug = "/slot"
    // const { data: slotData, isLoading, isError } = useApi(slug);

    const today = new Date();
    const tomorrow = new Date(today)
    tomorrow.setDate(today.getDate() + 1)

    const [step, setStep] = useState(1); // Step 1: Date selection, Step 2: Form, Step 3: Payment Summary

    const [fromDate, setFromDate] = useState(today);
    const [toDate, setToDate] = useState(fromDate);

    const [selectedSlot, setSelectedSlot] = useState<any>(null)          //this will be the user selected slot {name,_id,desc}

    const [availableSlots, setAvailableSlots] = useState<any[]>([]);
    const [loading, setLoading] = useState<boolean>(false)
    const [error, setError] = useState<any>("")

    const [paymentSummary, setPaymentSummary] = useState<any>({})
    const [userData, setUserData] = useState(user)

    const { register, handleSubmit, reset, watch, formState: { errors }   } = useForm<any>({
        defaultValues: {
            name: user?.name || "",
            email: user?.email || "",
            phone: user?.phone || "",
            address: user?.address || ""
        }

    });


    //When user state update, update in the form.
    useEffect(() => {
        reset({
            name: user?.name || "",
            email: user?.email || "",
            phone: user?.phone || "",
            address: user?.address || ""
        });
    }, [user])

    //When fromDate change, toDate automatically chnage to fromDate.
    useEffect(() => {
        setToDate(fromDate)
    }, [fromDate])


    useEffect(() => {
        setSelectedSlot(null)
    }, [availableSlots])


    useEffect(() => {
        setError("")
    }, [step])

    useEffect(() => {
        setStep(1);
    }, [drawerOpen])




    const checkAvailability = async () => {
        if (!fromDate || !toDate) {
            setError("Please select the date")
            return
        }
        try {

            setLoading(true)

            // Fetch available slots based on fromDate and toDate
            const { data } = await api.post("/space/check-availibility", {
                fromDate: formatISODate(fromDate),
                toDate: formatISODate(toDate),
                spaceId: space?._id
            })

            // console.log(data)
            if (data.success) {
                setAvailableSlots(disableBookingSlot(data?.data?.availableSlots, slots, fromDate));
                setStep(2)
            }

        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }



    };

    const handleNext = () => {
        setStep(step + 1);
    };

    const handlePre = () => {
        if (step === 1) {
            return;
        }
        setStep(step - 1);
    };


    const checkuserLoginAndMoveToNextStep = () => {

        // This means user is not logged in. Open signup modal
        if (!user?._id) {
            dispatch(openMenu())
            return;
        }
        setStep(step + 1)
    }

    async function onFormSubmit(data: any) {

        if(data.totalGuest > space?.maxCapacity){
            setError("Guest maximum capacity is " + space?.maxCapacity)
            return
        }


        // create the payment summary .
        const noOfDays = getDifferenceInDays(fromDate, toDate) + 1;
        const spaceAmount = selectedSlot?.name === "half-day" ? space?.halfDayPrice : space?.fullDayPrice;
        const amountWithoutTax = noOfDays * spaceAmount;
        const taxAmount = calculatePercentageAmount(amountWithoutTax, TAX_RATE); // Pass the tax rate here
        const amountWithTax = parseFloat(taxAmount) + amountWithoutTax;

        const paymentDetails = {
            fromDate: formatDate(fromDate),
            toDate: formatDate(toDate),
            noOfDays: noOfDays,
            spaceAmount: spaceAmount,
            amountWithoutTax: amountWithoutTax.toFixed(2),
            taxAmount: taxAmount,
            amountWithTax: amountWithTax.toFixed(2)
        };


        setPaymentSummary(paymentDetails);
        setUserData(data);

        // If user filled the form details correctly then next steps
        setStep(step + 1)
    }

    const handlePay = async () => {
        try {


            const bookingData = {
                ...userData,
                ...paymentSummary,

                fromDate: formatISODate(fromDate),     //Convert the date in ISO
                toDate: formatISODate(toDate),         // ""

                slotId: selectedSlot?._id,          //pass the selected slot.
                spaceId: space?._id,                //

            }

            //First close the modal
            toggleDrawer();

            const redirectUrl = `${BackendURI}/space-booking`;

            handlePayment(
                { amount: paymentSummary.amountWithTax, notes: ["space-booking"] },
                bookingData,
                redirectUrl
            )

            return;

            const paymentResponse:any = await makePayment({ amount: paymentSummary?.amountWithTax, notes: ["space-booking"] })

            console.log(paymentResponse)

            if (paymentResponse.status === true) {

                const bookingData = {
                    ...paymentResponse,
                    ...paymentSummary,
                    ...userData,
                    userId: user?._id,
                    spaceId: space?._id,
                    slotId: selectedSlot?._id

                }

                //make successfull, create the booking.
                const { data } = await authApi.post("space-booking", bookingData)

                if (data.success) {

                    console.log(data)
                    navigate.push("/bookings")
                } else {
                    //show the msg and popup that amount will be refunded within 2-3 working days
                }



            }
            else {

                // payment failed


            }

        } catch (error) {
            console.log(error)
        } finally {

        }
    };



    return (
        <div
            style={{ boxShadow: drawerOpen && '0 0 10px 2000px rgba(0, 0, 0, 0.5)' }}
            tabIndex={1}
            className={`fixed top-0 right-0 h-full w-full sm:w-[70%] md:w-[50%] lg:w-[40%] bg-white z-50 transform ${drawerOpen ? 'translate-x-0 ' : 'translate-x-full '
                } transition-transform duration-700 p-4`}
        >
            <div className="flex justify-between items-center ">
                <h2 className="text-2xl font-medium">Book {space?.name}</h2>
                <IoClose size={30} className="cursor-pointer" onClick={toggleDrawer} />
            </div>

            {step === 1 && (
                <div className="py-4">
                    <h3 className="text-xl mb-4">Check Availability</h3>
                    <div className="flex flex-col mb-4 ">
                        <label htmlFor="start">Start Date</label>
                        <DatePicker
                            showIcon
                            icon={<SlCalender className='mr-3'/>}
                            toggleCalendarOnIconClick
                            placeholderText="Select Start Date"
                            selected={fromDate}
                            isClearable
                            minDate={tomorrow}
                            onChange={(date: any) => setFromDate(date)}
                            className="mb-2 border-black border w-full"
                            dateFormat="d MMMM, yyyy"
                        />
                    </div>
                    <div className="flex flex-col mb-4">
                        <label htmlFor="end">End Date</label>
                        <DatePicker
                            showIcon
                            icon={<SlCalender className='mr-3'/>}
                            toggleCalendarOnIconClick
                            placeholderText="Select End Date"
                            selected={toDate}
                            isClearable
                            onChange={(date: any) => setToDate(date)}
                            className=" border-black border w-full mb-2"
                            minDate={fromDate}
                            dateFormat="d MMMM, yyyy"

                        />
                    </div>

                    <div className='flex justify-between'>


                        <Button className="bg-primary" onClick={checkAvailability}>Check Availability</Button>
                    </div>
                </div>
            )}

            {step === 2 && (
                <div className="py-4">
                    <h3 className="text-xl">Available Slots {`[${formatDate(fromDate)}]`} </h3>

                    <List className="flex flex-col " >
                        {slots?.map((slot: any, i:number) => (
                            !selectedSlot?._id && slot?._id === availableSlots?.[0] && setSelectedSlot(slot),

                            <ListItem role="link" key={slot._id} disabled={!availableSlots?.includes(slot._id)} onClick={e => setSelectedSlot(slot)}>
                                <Radio
                                    color="blue"
                                    containerProps={{
                                        className: "-mt-2 ",
                                    }}
                                    checked={slot._id === selectedSlot?._id}
                                    onChange={null}
                                />
                                <div className='w-full'>
                                    <p className="para-sm !font-medium">
                                        {formatTime(slot?.startTime)} -   {formatTime(slot?.endTime)}
                                    </p>
                                    <p className="font-normal text-sm">
                                        {slot?.description}
                                    </p>
                                </div>
                                <div className='ml-auto'>
                                    <h2 className='text-black whitespace-nowrap'> ₹ {slot?.name === "half-day" ? formatNumber(space?.halfDayPrice) : formatNumber(space?.fullDayPrice)}</h2>
                                </div>
                            </ListItem>

                        ))}
                    </List>
                    <div className='flex justify-between mt-5'>

                        <IconButton className='' variant='text' onClick={handlePre}> <IoMdArrowRoundBack size={25} color='grey' /> </IconButton>
                        <Button className="bg-primary " onClick={checkuserLoginAndMoveToNextStep} disabled={availableSlots.length === 0 || !selectedSlot?._id}>Next</Button>

                    </div>

                    {
                        availableSlots.length === 0 && (

                            <p className='text-red-500'>No slots available change the date!!!!</p>
                        )
                    }
                </div>
            )}

            {step === 3 && (
                <div className="py-4">
                    <h3 className="text-xl mb-4">Enter Your Details</h3>

                    <input
                        type="text"
                        placeholder="Name"
                        className={`border w-full mb-4 p-2  ${errors.name && "border-red-500 outline-none"}`}
                        {...register("name", { required: "Name is required" })}
                    />


                    <input
                        type="text"
                        placeholder="Address"
                        className={`border w-full mb-4 p-2  ${errors.address && "border-red-500 outline-none"}`}
                        {...register("address", { required: "Address is required" })}

                    />
                    <input
                        type="number"
                        placeholder="Total guest"
                        maxLength={space?.maxCapacity}
                        className={`border w-full mb-4 p-2  ${errors.totalGuest && "border-red-500 outline-none"}`}
                        {...register("totalGuest", { required: "Total guest required", maxLength: space?.maxCapacity})}

                    />
                    <input
                        type="text"
                        placeholder="Phone"
                        className={`border w-full mb-4 p-2  ${errors.phone && "border-red-500 outline-none"}`}
                        {...register("phone", { required: true })}

                    />
                    <input
                        type="email"
                        placeholder="Email"
                        className={`border w-full mb-4 p-2  ${errors.email && "border-red-500 outline-none"}`}
                        {...register("email", { required: true })}

                    />
                    <select id=""
                        className={`border w-full mb-4 p-2  ${errors.functionName && "border-red-500 outline-none"}`}
                        {...register("functionName", { required: true })}

                    >
                        <option value="">Select functions</option>
                        {
                            space?.functions?.map((item: any, i: number) => {
                                return <option key={i} value={item}>{item?.toUpperCase()}</option>
                            })
                        }
                        <option value="other">Other</option>
                    </select>
                    {/* <input
                        type="text"
                        placeholder="Hall Type"
                        className="border w-full mb-4 p-2"
                    /> */}
                    <div className='flex justify-between mt-5'>

                        <IconButton className='' variant='text' onClick={handlePre}> <IoMdArrowRoundBack size={25} color='grey' /> </IconButton>
                        <Button className="bg-primary " onClick={e => handleSubmit(onFormSubmit)()}>Next</Button>

                    </div>
                </div>
            )}

            {step === 4 && (
                <div className="py-4">
                    <h3 className="text-xl mb-4 !font-medium ">Payment Summary</h3>

                    <div>
                        <p>{space?.name}</p>

                        <p className=' !text-[12px]'> {formatTime(selectedSlot?.startTime)} - {formatTime(selectedSlot?.endTime)} | {selectedSlot?.description} </p>

                    </div>

                    <div className='price-table mt-5'>


                        <div className='flex items-center justify-between border-b p-2'>
                            <div>
                                <p>{paymentSummary?.fromDate} - {paymentSummary?.toDate}</p>

                                <p className='!text-[12px]'>
                                    {formatNumber(paymentSummary.spaceAmount)} x {paymentSummary?.noOfDays}Days
                                </p>

                            </div>
                            <p>₹ {formatNumber(paymentSummary.amountWithoutTax)} </p>
                        </div>
                        <div className='flex items-center justify-between border-b p-2'>
                            <p>{TAX_RATE}% Tax</p>
                            <p>₹ {formatNumber(paymentSummary?.taxAmount)}</p>
                        </div>
                        <div className='flex items-center justify-between border-b p-2 bg-red-50 mt-2'>
                            <p> Total Price To Pay</p>
                            <p>₹ {formatNumber(paymentSummary.amountWithTax)}</p>
                        </div>

                    </div>
                    <div className='flex justify-between mt-5'>

                        <IconButton className='' variant='text' onClick={handlePre}> <IoMdArrowRoundBack size={25} color='grey' /> </IconButton>
                        <Button className="bg-primary " onClick={handlePay}>Pay</Button>

                    </div>
                </div>
            )}

            {error && (

                <p className='text-red-500 mt-5'>
                    {error}
                </p>
            )}
        </div>
    );
};

export default BookingDrawer;
