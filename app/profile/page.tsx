'use client';
import { Button, Input, Option, Select } from '@/components/common/UI-Element';
import { addUser } from '@/context/userSlice';
import { authApi } from '@/utils/apiRequest';
import React, { useEffect, useState } from 'react'
import { Controller, useForm } from 'react-hook-form';
import { MdEdit } from 'react-icons/md';
import { useSelector, useDispatch } from 'react-redux';
import countries from '../../utils/countries.json'


export default function page() {
   const user = useSelector((state: any) => state.user)

  const dispatch = useDispatch()

  const [loading, setLoading] = useState<boolean>(false)
  const [enableEdit, setEnableEdit] = useState<boolean>(true)
  const [upcomingBooking, setUpcomingBooking] = useState([]);

  const { register, handleSubmit, reset, formState: { errors }, control } = useForm({
    values: {
      ...user
    }
  });


  //Fetch the upcomming booking for a user.
  useEffect(() => {

    const url = "/site-user/upcoming-booking"

    const fetchUpcomingBooking = async () => {
      const { data } = await authApi(url)

      if (data.success) {
        setUpcomingBooking(data?.upcomingBookings)
      }
    }

    fetchUpcomingBooking()

  }, [])



  const handleUpdate = async (data: any) => {
    const url = `/site-user/update`

    try {
      setLoading(true)
      const { data: response } = await authApi.put(url, data)

      if(response.success){
        const user = response?.data;
        dispatch(addUser(user))
        setEnableEdit(true)
        alert("Profile Updated")
      }else{
        alert("Some went wroung!!!")
      }

    } catch (error: any) {
      alert(error.message)
      console.log(error)

    } finally {
      setLoading(false)
    }

  }

  return (
    <section className='section'>
      <div className="wrapper">
        <div className='w-full h-10 bg-primary flex justify-between items-center'>
          <p className='User !text-white text-xl p-5'>My Profile</p>
          <Button variant='text' size='sm' className='flex items-center gap-2 text-white font-bold' onClick={e => setEnableEdit(!enableEdit)}> <MdEdit /> Edit</Button>
        </div>

        <div className="profile-form-container mt-10">

          <form className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10' onSubmit={handleSubmit(handleUpdate)}>

            <Input label="Name" type='text' disabled={enableEdit}   {...register("name", { required: true })} />
            <Input label="Phone" disabled={true} {...register("phone", { required: true })} />
            <Input label="Eamil" type='email' disabled={enableEdit}  {...register("email", { required: true })} />
            <Input label="Pan No." type='text' disabled={enableEdit}  {...register("panNo", { minLength: 10, maxLength: 10 })} />


            <Controller
              name="gender"
              control={control}
              defaultValue={user.gender || ''} // Set default value from user or empty
              render={({ field }) => (
                <Select
                  label="Gender"
                  disabled={enableEdit}
                  {...field} // Spread field props to integrate with react-hook-form
                >
                  <Option value="male" key="male">Male</Option>
                  <Option value="female" key="female">Female</Option>
                  <Option value="other" key="other">Other</Option>
                </Select>
              )}
            />
            <Input type='date' className=' border rounded-md p-2 text-para' disabled={enableEdit} title='Date of birth' placeholder='DOB' {...register("dob", { required: false })} />
            {/* Country Select */}
            <Controller
              name="country"
              control={control}
              defaultValue={user.country || ''} // Set default value from user or empty
              render={({ field: {onChange, value, ...field} }) => (
                <Select
                  label="Country"
                  disabled={enableEdit}
                  value={value}
                  onChange={onChange}
                  {...field}
                >
                  {countries?.map((country: any) => (
                    <Option key={country?.code} value={country?.code}>
                      {country?.name}
                    </Option>
                  ))}
                </Select>
              )}
            />
            <Input label="state"  disabled={enableEdit} {...register("state", { required: false })} />



            <Input label="City" disabled={enableEdit}  {...register("city")} />
            <div className='sm:col-span-2'>
              <Input label="Address" className='!col-span-2' disabled={enableEdit} {...register("address", { required: false })} />
            </div>
            <Input label="Pin Code" type='number' disabled={enableEdit}  {...register("pinCode")} />

            <div className='sm:grid-cols-2 md:col-span-3 lg:col-span-4 flex justify-center '>

              <Button className='bg-primary ' loading={loading} disabled={enableEdit} type='submit'>Update</Button>
            </div>
          </form>

          <div className='text-center mt-5'>
            {/* Show errors */}

            {Object.keys(errors)?.map((errName, i) => {
              return <p key={i} className=' text-center text-red-500'>Error: Invalid {errName}</p>
            })}

          </div>
        </div>

      </div>
    </section>
  )
}
