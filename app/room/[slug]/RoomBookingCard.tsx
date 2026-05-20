'use client';
import { Card, CardBody, Button, Dialog, DialogHeader, Typography, DialogBody, Checkbox, Step, Stepper, IconButton } from "@/components/common/UI-Element";
import { openMenu } from "@/context/signupModalSlice";
import { formatISODate, formatDate } from "@/utils/dateCalculationFunction";
import { formatNumber } from "@/utils/formatNumber";
import { pluralize } from "@/utils/grammer";
import { handlePayment } from "@/utils/payment";
import React, { useState, useEffect } from "react";
import { IoIosAdd, IoMdClose } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import PriceBreakdownModal from "./PriceBreakdownModal";
import BackendURI from "@/utils/BackendURI";
import Chip from "@/components/common/UI-Element/Chip";

const RoomBookingCard = ({ roomData, bookingDetails, isRoomAvailable, errorMsg, breakfast, setBreakfast, isLoading }: any) => {
    const dispatch = useDispatch();
    const [openBookingDialog, setOpenBookingDialog] = useState(false);
    const [docType, setDoctype] = useState("");
    const [docNumber, setDocNumber] = useState("");
    const [GSTNumber, setGSTNumber] = useState("");
    const [showGSTField, setShowGSTField] = useState(false)
    const user = useSelector((state: any) => state.user);
    const [loading, setLoading] = useState(false);
    const [openPriceBreakdownModal, setOpenPriceBreakdownModal] = useState(false);
    // ------------------Guest Details----------------------------------------
    const [activeStep, setActiveStep] = React.useState(0);
    const [guestDetails, setGuestDetails] = useState<any>([{ phone: user?.phone, email: user?.email }])
    useEffect(() => {
        setActiveStep(0);

        setGuestDetails([{ phone: user?.phone, email: user?.email }])
    }, [openBookingDialog, user])

    const handleInputChange = (index: any, field: any, value: any) => {
        setGuestDetails((prev: any) => {
            const updatedGuests = [...prev];
            updatedGuests[index] = {
                ...updatedGuests[index],
                [field]: value,
            };
            return updatedGuests;
        });
    };

    // ----------------------------------------------------------

    const noOfRoomOrBed = roomData?.slug === "dormitory" ? roomData?.noOfAdults + " " + pluralize(roomData?.noOfAdults, "Bed") : roomData?.totalRoomsRequired + " " + pluralize(roomData?.totalRoomsRequired, "Room") || pluralize(1, "Room");

    // =========================Total Amount which user will After adding AddOns========================================

    //By default we are taking the room tax and price.
    let totalAmountWithTax = roomData?.totalRoomPriceWithTax;
    let totalTaxAmount = roomData?.roomTaxPrice;

    if (breakfast) {  //Taking the breakfast price and tax if the room can book the breakfast.
        totalAmountWithTax += roomData?.totalBreakfastPriceWithTax;
        totalTaxAmount += roomData?.breakfastTaxPrice;
    }
    // ============================================================================

    const handleBooking = async () => {
        try {
            setLoading(true)
            //First close the modal
            setOpenBookingDialog(false);

            //This means user is not logged in. Open signup modal
            if (!user?._id) {
                dispatch(openMenu())
                return;
            }
            //extract the data which we need to recheck in server for room booking
            const { _id: roomId, totalRoomsRequired, children, } = roomData;
            // const { _id: roomId, noOfAdults, totalRoomsRequired, children, } = roomData;
            const noOfAdults = bookingDetails?.noOfAdults != 0 ? bookingDetails?.noOfAdults : roomData.minCapacity

            //Format the date in ISO
            const checkInDate = formatISODate(bookingDetails.checkInDate)
            const checkOutDate = formatISODate(bookingDetails.checkOutDate);
            //While creaing the order, we are calculating the totalRoomsReq and noOfDays based on checkIn,checkOut and noOfAdults.
            totalAmountWithTax = Math.round(totalAmountWithTax);

            const bookingData = {
                roomId,
                noOfAdults,
                noOfRooms: totalRoomsRequired,           //Here we are passing the calculated noOfRooms, not the user selected noOfRooms.
                children,                            //This is the noOfChilren like 3                                    //This is the noOfChilren like 3
                // children: new Array(children),                            //This is the noOfChilren like 3                                    //This is the noOfChilren like 3
                childrenAge: bookingDetails?.childrenAge,    //This is the age of the children in array. [7,6,9];

                breakfast: 0, //Remove default value 0 from here only if want to send breakfast from the website. 

                totalAmountWithTax,  //while creating the order, we calculate the amount and check if this totalamountWithTax is equal or not.
                checkInDate,
                checkOutDate,
                docType: docType,
                docNumber: docNumber,
                GSTNumber: GSTNumber,
                guestDetails,
            }

            const redirectUrl = `${BackendURI}/room-booking`;

            handlePayment(
                { amount: totalAmountWithTax, notes: ["room-booking"] },
                bookingData,
                redirectUrl
            )
            return;

        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div >
            <Card className='w-full'>
                <CardBody className='flex flex-col gap-2'>
                    <h1 className='heading-md text-primary'>
                        {roomData.name}
                        <p className='text-[12px] sm:text-[15px] !text-primary !font-[500]'>Fit for Minimum {roomData?.minCapacity} Adults</p>
                    </h1>
                    <div className='flex items-center gap-5'>
                        <p className='text-sm'>{formatDate(bookingDetails?.checkInDate)} 02:00 PM </p>
                        <p className='text-sm'> {formatDate(bookingDetails?.checkOutDate)} 11:00 AM</p>
                    </div>

                    <div>
                        <p>
                            {roomData?.noOfDays} {pluralize(roomData?.noOfDays, "Night")} {" | "}

                            {bookingDetails?.noOfAdults != 0 ? bookingDetails?.noOfAdults : roomData.minCapacity} Adults {" | "} {roomData?.children} Children {" | "}

                            {roomData?.slug === "dormitory" ?
                                bookingDetails?.noOfAdults != 0 ?
                                    bookingDetails?.noOfAdults + " " + pluralize(bookingDetails?.noOfAdults, "Bed")
                                    :
                                    roomData?.minCapacity + " " + pluralize(roomData?.minCapacity, "Bed")
                                :
                                roomData?.totalRoomsRequired + " " + pluralize(roomData?.totalRoomsRequired, "Room") || pluralize(1, "Room")
                            }
                            {
                                roomData?.price < roomData?.originalPrice && roomData?.totalRoomsRequired && (
                                    <p className='pt-2 text-green-600 text-xs'>
                                        Summer cool discount {" "}
                                        <span className="font-bold ">
                                            ₹{(roomData?.originalPrice - roomData?.price) * Number(roomData?.totalRoomsRequired)}
                                        </span>
                                        {" "}  till 31st July 2026

                                    </p>
                                )
                            }
                        </p>
                    </div>

                    {/* Un-comment to add breakfast option [on backend work on calculate room price file and it will start working.] */}
                    {/* <div className='flex gap-3 mt-2'>
                        {
                            !breakfast ? (
                                <Button className='bg-primary px-2 py-1 text-white font-normal text-sm flex items-center gap-2' size='sm' onClick={e => setBreakfast(roomData?.noOfAdults)}> Breakfast {" "}
                                    <IoIosAdd size={20} />
                                </Button>
                            ) : (
                                <Chip size="sm" variant="ghost" open={breakfast} value="Breakfast Included" onClose={() => setBreakfast(0)} className='font-normal' />
                            )

                        }

                    </div> */}


                    {/* Show this only when the room is available. */}
                    <div className='price-table mt-2'>

                        {
                            isRoomAvailable && !isLoading && roomData?._id ? (
                                <>

                                    <div className='flex items-center justify-between border-b p-2'>

                                        <p>
                                            {noOfRoomOrBed}
                                            {" x "}
                                            {roomData?.noOfDays} {pluralize(roomData?.noOfDays, "Night")}

                                        </p>

                                        <p>{
                                            roomData?.price < roomData?.originalPrice && roomData?.totalRoomsRequired && (
                                                <span className="text-gray-500 line-through text-sm">₹{formatNumber((roomData.totalRoomPriceWithoutTax + (roomData?.totalRoomsRequired * (roomData?.originalPrice - roomData?.price))))}</span>

                                            )
                                        } {" "}
                                            ₹{formatNumber(roomData?.totalRoomPriceWithoutTax)}</p>
                                    </div>

                                    {
                                        breakfast ? (

                                            <div className='flex items-center justify-between border-b p-2'>
                                                <p> Breakfast</p>
                                                <p>₹{formatNumber(roomData?.totalBreakfastPriceWithoutTax)} fsf</p>
                                            </div>
                                        ) : null
                                    }



                                    <div className='flex items-center justify-between border-b p-2'>
                                        <p> {roomData?.taxRate * 100}% Tax</p>
                                        <p>₹{formatNumber(totalTaxAmount)}</p>
                                    </div>


                                    <div className='flex items-center justify-between border-b p-2 bg-red-50 mt-2'>
                                        <p> Total Price To Pay</p>
                                        <p>₹{formatNumber(totalAmountWithTax)}</p>
                                    </div>


                                    <div className='flex justify-center gap-2 mt-2'>
                                        <p className='para-sm !text-blue-800 underline cursor-pointer' onClick={e => setOpenPriceBreakdownModal(true)}>View Price Details</p>
                                    </div>
                                </>
                            ) : null         //Show loading screen when the data is loading.
                        }


                    </div>
                    <Button className='w-full mt-2 bg-primary' onClick={() => {

                        //This means user is not logged in. Open signup modal
                        if (!user?._id) {
                            dispatch(openMenu())
                            return;
                        }
                        setOpenBookingDialog(true)

                    }} disabled={!isRoomAvailable} >{isRoomAvailable ? " Book" : "Not available"}</Button>
                    {
                        !isRoomAvailable && (

                            <p className='text-red-500'>{errorMsg}</p>
                        )
                    }

                    <p className='para-sm text-center mt-2'> By continuing you agree to our <a href="/refund-policy-annekaa" target='_blank' className='underline'>Refund Policy</a></p>

                </CardBody>
            </Card>
            {/* Booking form for payment. */}
            {openBookingDialog &&
                <Dialog zIndex={9999} open={openBookingDialog} handler={() => setOpenBookingDialog(!openBookingDialog)} className='min-h-[50vh] max-h-[100vh]! overflow-y-auto' dismiss={{
                    enabled: false
                }}>
                    <DialogHeader className="relative m-0 block z-50 ">

                        <div className="w-full">
                            <Typography variant="h4" color="blue-gray">
                                {roomData?.name}
                            </Typography>

                            <div>
                                <Typography variant='small'>
                                    {roomData?.noOfDays} {pluralize(roomData?.noOfDays, "Night")} {" | "}

                                    {bookingDetails?.noOfAdults != 0 ? bookingDetails?.noOfAdults : roomData.minCapacity} Adults {" | "}, {roomData?.children} Children {" | "}

                                    {roomData?.slug === "dormitory" ?
                                        bookingDetails?.noOfAdults != 0 ?
                                            bookingDetails?.noOfAdults + " " + pluralize(bookingDetails?.noOfAdults, "Bed")
                                            :
                                            roomData?.minCapacity + " " + pluralize(roomData?.minCapacity, "Bed")
                                        :
                                        roomData?.totalRoomsRequired + " " + pluralize(roomData?.totalRoomsRequired, "Room") || pluralize(1, "Room")
                                    }
                                    {/* {noOfRoomOrBed} */}
                                </Typography>
                            </div>

                            <Stepper
                                className='mt-6  mx-auto'
                                activeLineClassName="bg-primary"
                                activeStep={activeStep}>

                                <Step className='cursor-pointer' onClick={() => setActiveStep(0)}
                                    activeClassName="!bg-primary"
                                    completedClassName="!bg-primary"> 1

                                    <div className="absolute left-0  -bottom-[1.6rem] w-max text-center">
                                        {/* <Typography
                                        variant="h6"
                                        color={activeStep === 0 ? "blue-gray" : "gray"}
                                    >
                                        Details
                                    </Typography> */}

                                    </div>
                                </Step>
                                <Step className='cursor-pointer text-white'
                                    activeClassName="!bg-primary"
                                    completedClassName="!bg-primary"
                                >
                                    2
                                    <div className="absolute right-0 -bottom-[1.6rem] w-max text-center">
                                        {/* <Typography
                                        variant="h6"
                                        color={activeStep === 0 ? "blue-gray" : "gray"}
                                    >
                                        Payment
                                    </Typography> */}

                                    </div>
                                </Step>
                                {/* <Step className='!bg-primary text-white' onClick={() => setActiveStep(2)}>3</Step> */}
                            </Stepper>
                        </div>


                        {/* This icon is for close the modal */}
                        <IconButton
                            size="sm"
                            variant="text"
                            className="!absolute right-3.5 top-3.5"
                            onClick={e => setOpenBookingDialog(!openBookingDialog)}
                        >
                            <IoMdClose className="h-4 w-4 stroke-2" />
                        </IconButton>

                    </DialogHeader>
                    {
                        activeStep === 0 ? (
                            <DialogBody>

                                <div className=''>

                                    {/* <h2 className='heading-sm'>Guest Details:</h2> */}
                                    <Typography variant="h5" color="blue-gray">
                                        Fill Guest Details:
                                    </Typography>

                                    <div className='flex gap-5 mt-5'>
                                        <label htmlFor="phone" className='w-full text-black text-nowrap flex items-center gap-2'>Phone:
                                            <input type="text" placeholder='' value={guestDetails[0]?.phone as string} className="para-sm outline-none border-b border-gray-500 w-full" onChange={(e) => handleInputChange(0, "phone", e.target.value)} />
                                        </label>
                                        <label htmlFor="email" className='w-full text-black text-nowrap flex items-center gap-2'>Email:
                                            <input type="email" placeholder='' value={guestDetails[0]?.email} className="para-sm outline-none border-b border-gray-500 w-full" onChange={(e) => handleInputChange(0, "email", e.target.value)} />
                                        </label>
                                    </div>
                                    {/* bookingDetails?.noOfAdults != 0 ? bookingDetails?.noOfAdults : roomData.minCapacity */}
                                    <div className="mt-5 flex flex-col gap-8">
                                        {/* {[...new Array(Number(roomData?.noOfAdults || 0))]?.map((_, i) => { */}
                                        {[...new Array(Number(bookingDetails?.noOfAdults != 0 ? bookingDetails?.noOfAdults : roomData.minCapacity || 0))]?.map((_, i: number) => {
                                            return (
                                                <div key={i} className="flex items-center gap-5">
                                                    <label htmlFor={`name-${i}`} className="text-black text-nowrap">
                                                        Adult {i + 1}:
                                                    </label>
                                                    <input
                                                        type="text"
                                                        placeholder="Name"
                                                        name="name"
                                                        id={`name-${i}`}
                                                        value={guestDetails[i]?.name}
                                                        className="para-sm outline-none border-b border-gray-500 w-full"
                                                        onChange={(e) => handleInputChange(i, "name", e.target.value)}
                                                    />
                                                    <input
                                                        type="number"
                                                        placeholder="Age"
                                                        name="age"
                                                        value={guestDetails[i]?.age}
                                                        className="para-sm outline-none w-[50px] md:w-[80px] border-b border-gray-500"
                                                        onChange={(e) => handleInputChange(i, "age", e.target.value)}
                                                    />
                                                </div>
                                            );
                                        })}
                                    </div>

                                    <Button className='w-full mt-5 bg-primary' onClick={e => setActiveStep(1)} disabled={!isRoomAvailable}>NEXT</Button>


                                </div>
                            </DialogBody>
                        ) : (
                            <DialogBody>

                                <div className='flex flex-col sm:flex-col justify-between gap-3'>
                                    <div className='flex gap-3'>
                                        <p className='para-sm !font-medium'>Check In:</p>
                                        <p className='para-sm'> {formatDate(bookingDetails?.checkInDate)},  02:00PM </p>
                                    </div>
                                    {/* <p className='para-sm'><b>To</b></p> */}
                                    <div className='flex gap-3'>
                                        <p className='para-sm !font-medium'>Check Out:</p>
                                        <p className='para-sm'>  {formatDate(bookingDetails?.checkOutDate)},  11:00AM </p>
                                    </div>
                                </div>

                                <div className='price-table mt-5 '>
                                    <div className='flex items-center justify-between border-b p-2'>
                                        <p>
                                            {roomData?.slug === "dormitory" ? roomData?.noOfAdults + " " + pluralize(roomData?.noOfAdults, "Bed") : roomData?.totalRoomsRequired + " " + pluralize(roomData?.totalRoomsRequired, "Room") || pluralize(1, "Room")
                                            }
                                            {" x "}
                                            {roomData?.noOfDays} {pluralize(roomData?.noOfDays, "Night")}
                                        </p>

                                        <p>₹{formatNumber(roomData?.totalRoomPriceWithoutTax)}</p>
                                    </div>

                                    {
                                        breakfast ? (
                                            <div className='flex items-center justify-between border-b p-2'>
                                                <p> Breakfast</p>
                                                <p>₹{formatNumber(roomData?.totalBreakfastPriceWithoutTax)}</p>
                                            </div>

                                        ) : null
                                    }
                                    <div className='flex items-center justify-between border-b p-2'>
                                        <p> {roomData?.taxRate * 100}% Tax</p>
                                        <p>₹{formatNumber(totalTaxAmount)}</p>
                                    </div>


                                    <div className='flex items-center justify-between border-b p-2 bg-red-50 mt-2'>
                                        <p> Total Price To Pay</p>
                                        <p>₹{formatNumber(totalAmountWithTax)}</p>
                                    </div>



                                    <div className='mt-5 '>

                                        <Checkbox
                                            label={

                                                "GST Number"

                                            }
                                            containerProps={{
                                                className: "-mt-1",
                                            }}
                                            onChange={(e) => setShowGSTField(e.target.checked)}
                                        />

                                        {
                                            showGSTField && (

                                                <input type="text" placeholder="GST number" className='outline-none border-b border-gray-400 para-sm w-full py-1 px-2 rounded-md ' maxLength={15} value={GSTNumber} onChange={e => setGSTNumber(e.target.value?.toUpperCase())} />
                                            )
                                        }
                                    </div>

                                    <Button className='w-full mt-5 bg-primary' onClick={handleBooking} disabled={!isRoomAvailable}>{isRoomAvailable ? " Pay Now" : "Not available"}</Button>


                                </div>
                            </DialogBody>
                        )
                    }
                </Dialog>
            }
            {/* PriceBreakdown modal */}
            <PriceBreakdownModal bookingDetails={bookingDetails} setOpenPriceBreakdownModal={setOpenPriceBreakdownModal} openPriceBreakdownModal={openPriceBreakdownModal} roomData={roomData} totalTaxAmount={totalTaxAmount} totalAmountWithTax={totalAmountWithTax} breakfast={breakfast} />
        </div>
    )
}

export default RoomBookingCard