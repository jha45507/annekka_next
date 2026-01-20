import { Dialog, DialogHeader, Typography, DialogBody, DialogFooter, Button } from '@/components/common/UI-Element'
import { formatDate, getShortDate } from '@/utils/dateCalculationFunction'
import { formatNumber } from '@/utils/formatNumber'
import { pluralize } from '@/utils/grammer'
import React, { useState } from 'react'



const PriceBreakdownModal = ({ openPriceBreakdownModal, setOpenPriceBreakdownModal, roomData, totalTaxAmount, totalAmountWithTax, breakfast, bookingDetails }: any) => {
    return (
        <>
            <Dialog open={openPriceBreakdownModal} size='xl' handler={setOpenPriceBreakdownModal} className='max-h-[100vh] overflow-y-auto z-50' tabIndex={1}>
                <DialogHeader className='flex flex-col justify-center items-center'>
                    <Typography variant="h4" color="blue-gray">
                        {roomData.name}

                    </Typography>
                    <div className='flex items-center gap-5'>
                        <Typography variant='small'>{formatDate(roomData?.checkIn)} 02:00 PM </Typography>
                        <Typography variant='small'> {formatDate(roomData?.checkOut)} 11:00 AM</Typography>
                    </div>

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

                            {/* {roomData?.slug === "dormitory" ? roomData?.noOfAdults + " " + pluralize(roomData?.noOfAdults, "Bed") || pluralize(1, "Bed") : roomData?.totalRoomsRequired + " " + pluralize(roomData?.totalRoomsRequired, "Room") || pluralize(1, "Room")
                            } */}

                        </Typography>
                    </div>
                </DialogHeader>
                <DialogBody>

                    <div className='flex items-center justify-between border-b p-2'>

                        <p className='font-medium'>Date</p>
                        <p className='font-medium'>Room Price</p>
                        <p className='font-medium'>No of Room</p>
                        <p className='font-medium'>Extra Bed</p>
                        <p className='font-medium'>Total</p>

                    </div>

                    {
                        roomData?.priceBreakdown?.map((item: any, i:number) => {
                            return (
                                <div className='flex items-center justify-between border-b p-2' key={i}>

                                    <p>{getShortDate(item.date)}</p>
                                    <p>₹{item.roomPrice}</p>
                                    <p>{roomData?.totalRoomsRequired}</p>
                                    <p>{item?.extraBed ? `₹${item.extraBed}*${item.extraBedPrice}` : "----"} </p>
                                    <p>₹{formatNumber(item?.totalPrice)}</p>

                                </div>
                            )
                        })
                    }


                    <div className='flex items-center justify-between  p-2'>
                        <p> Total Price</p>
                        <p>₹{formatNumber(roomData?.totalRoomPriceWithoutTax)} </p>
                    </div>

                    {
                        breakfast ? (
                            <div className='flex items-center justify-between border-b p-2'>
                                <p> Breakfast </p>
                                <p>₹{roomData?.breakfastPrice} x {roomData?.noOfAdults}{pluralize(roomData?.noOfAdults, "Adult")} x  {roomData?.noOfDays}D</p>
                                <p>₹{formatNumber(roomData?.totalBreakfastPriceWithoutTax)}</p>
                            </div>
                        ) : null
                    }

                    <div className='flex items-center justify-between  p-2'>
                        <p> {roomData?.taxRate * 100}% Tax</p>
                        <p>₹{formatNumber(totalTaxAmount)}</p>
                    </div>

                    <div className='flex items-center justify-between border-b p-2 bg-red-50 mt-2'>
                        <p> Total Price To Pay</p>
                        <p>₹{formatNumber(totalAmountWithTax)}</p>
                    </div>

                </DialogBody>
                <DialogFooter>
                    <Button
                        variant="text"
                        color="red"
                        onClick={(e:any) => setOpenPriceBreakdownModal(false)}
                        className="mr-1"
                    >
                        <span>Close</span>
                    </Button>

                </DialogFooter>
            </Dialog>
        </>
    )
}

export default PriceBreakdownModal