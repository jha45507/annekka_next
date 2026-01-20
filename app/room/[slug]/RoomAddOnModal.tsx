import { Dialog, DialogHeader, Typography, DialogBody, DialogFooter, Button, List, ListItem } from '@/components/common/UI-Element';
import { pluralize } from '@/utils/grammer';
import React, { useEffect, useState } from 'react';
import { IoIosAdd } from 'react-icons/io';
import { FiMinus } from "react-icons/fi";

const RoomAddOnModal = ({ openAddOnModal, setOpenAddOnModal, roomData, breakfast, setBreakfast, kitchen, setKitchen }: any) => {

    //If user change the noOfAdults then again calculate the breakfast price.
    useEffect(() => {
        if (breakfast) {
            setBreakfast(roomData?.noOfAdults)
        }

    }, [roomData])

    const toggleBreakfast = () => {
        if (!breakfast) {
            setBreakfast(roomData?.noOfAdults);
        } else {
            setBreakfast(0)
        }
    }

    const toggleKitchen = () => {
        setKitchen(!kitchen);
    }



    return (
        <>
            <Dialog open={openAddOnModal} size='md' handler={setOpenAddOnModal} className='max-h-[100vh] overflow-y-auto'>
                <DialogHeader className='flex flex-col justify-center items-center'>
                    <Typography variant="h4" color="blue-gray">
                            Add Extra Services
                    </Typography>
                </DialogHeader>
                <DialogBody>
                    <List className='flex flex-col gap-5'>
                        <ListItem className='flex gap-5 items-center' onClick={toggleBreakfast}>
                            {
                                breakfast === 0 ? (

                                    <IoIosAdd size={25} className='' />
                                ) : (

                                    <FiMinus size={25} className='' />
                                )
                            }
                            <div>
                                <h2 className='para'>Breakfast</h2>

                                <p className='text-sm'>₹{roomData?.breakfastPrice} x {roomData?.noOfAdults}{pluralize(roomData?.noOfAdults, "Adult")} x  {roomData?.noOfDays}{pluralize(roomData?.noOfDays, "Day")}</p>

                            </div>

                            <div className=' ml-auto'>
                                <p className='text-xl text-black'>₹{roomData?.totalBreakfastPriceWithoutTax}</p>
                                <p className='text-sm'> + {roomData?.taxRate * 100}% tax </p>
                            </div>

                        </ListItem>
                        <ListItem disabled={!roomData.kitchen?.available} className='flex gap-5 items-center' onClick={toggleKitchen}>
                            {
                                kitchen ? (

                                    <FiMinus size={25} className='' />
                                ) : (

                                    <IoIosAdd size={25} className='' />
                                )
                            }
                            <div>
                                <h2 className='para'>Kitchen</h2>
                                <p className='text-sm'>₹{roomData?.kitchen?.price} x  {roomData?.noOfDays}{pluralize(roomData?.noOfDays, "Day")}</p>

                            </div>

                            <div className=' ml-auto'>
                                <p className='text-xl text-black'>₹{roomData?.kitchen?.totalKitchenPriceWithoutTax}</p>
                            </div>
                        </ListItem>
                    </List>
                </DialogBody>
                <DialogFooter>
                    <Button
                        variant="text"
                        onClick={e => setOpenAddOnModal(false)}
                        className="mr-1"
                    >
                        <span>Close</span>
                    </Button>

                </DialogFooter>
            </Dialog>
        </>
    )
}

export default RoomAddOnModal;