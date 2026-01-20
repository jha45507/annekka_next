'use client';
import React, { useEffect, useRef, useState } from 'react'
import api from '@/utils/apiRequest';
import { IoMdClose } from 'react-icons/io'
import { RiLockPasswordFill } from "react-icons/ri";
import { FaUser, FaPhone, FaVoicemail } from 'react-icons/fa'
import { useDispatch, useSelector } from 'react-redux';
import { addUser } from '@/context/userSlice';
import { closeMenu, toggleMenu } from '@/context/signupModalSlice';
import countries from '@/utils/countries.json'
import ForgotPassword from './common/ForgotPassword';
import { useForm } from 'react-hook-form';
import { Dialog, DialogHeader, DialogBody, Card, CardBody, Input, Checkbox, CardFooter, Button } from './common/UI-Element';
import SelectCity from './common/SelectCity';
import { set } from 'date-fns';

const LoginModal = () => {

    const dispatch = useDispatch();
    const signupModal = useSelector((state: any) => state.signupModal)

    const inputRefs = useRef<any>([]);
    const [otp, setOtp] = useState(new Array(6).fill("")); // Track OTP values
    const [timer, setTimer] = useState(0); // 2 minutes in seconds
    const [isOTPSent, setIsOTPSend] = useState(false);
    const [msg, setMsg] = useState("")

    const [registrationStep, setRegistrationStep] = useState(1); //first registration step is otp verification, 2nd is user creatation.
    const { register, handleSubmit, reset, watch, setValue , formState: { errors } } = useForm();
    const countryCode = watch("countryCode", "+91")     //default value +91
    const phone = watch("phone")     //default value +91


    const [dialogType, setDialogType] = useState("login")
    const [showPassword, setShowPassword] = useState(false)
    const [loading, setLoading] = useState<boolean>(false);


    //If signupModal close, reset to login page, and all field to default value.
    useEffect(() => {

        setDialogType("login");
        setRegistrationStep(1);
        setIsOTPSend(false);
        setOtp(new Array(6).fill(""));
        setTimer(0);
        setMsg("");
        setValue("countryCode", "+91")

    }, [signupModal.isOpen])

    const handleLogin = async (data: any) => {

        // console.log(data)

        if (dialogType === "signup" && registrationStep === 1) {
            return;
        }


        if (dialogType === "login") {

            const url = '/site-user/login'

            try {
                setLoading(true)
                const { data: response } = await api.post(url, data)


                if (response.success) {

                    //save token to the stroage and redirect to the dashboard
                    localStorage.setItem("web-token", response.token)


                    //set the user in the global context, so that the pages become available.
                    dispatch(addUser(response.user))
                    reset()
                    handleCloseSignUpModal()            //This will close the singup modal
                } else {
                    //password or usename is  invalid
                    alert(response.message)
                }

            } catch (error: any) {
                alert(error.message)
                console.log(error)

            } finally {
                setLoading(false)
            }

        }
        else {       //signup

            const url = '/site-user/register'

            try {
                setLoading(true)
                const { data: response } = await api.post(url, { ...data, countryCode, phone, otp: otp.join("") })


                if (response.success) {

                    //save token to the stroage and redirect to the dashboard
                    localStorage.setItem("web-token", response.token)


                    //set the user in the global context, so that the pages become available.
                    dispatch(addUser(response.user))
                    reset()
                    handleCloseSignUpModal()            //This will close the modal
                    setRegistrationStep(1);
                    setIsOTPSend(false)
                } else {
                    //password or usename is  invalid
                    alert(response.message)
                }

            } catch (error: any) {
                alert(error.message)
                console.log(error)

            } finally {
                setLoading(false)
            }


        }
        // console.log(data)
    }

    //OTP Timmer
    useEffect(() => {
        // Countdown timer logic
        if (timer > 0) {
            const interval = setInterval(() => {
                setTimer((prevTimer) => prevTimer - 1);
            }, 1000);
            return () => clearInterval(interval);
        }
    }, [timer]);



    const handleCloseSignUpModal = () => {
        dispatch(closeMenu())
        // setDialogOpen(!dialogOpen)
    }
    const handleToggleSignUpModal = () => {
        dispatch(toggleMenu())
        // setDialogOpen(!dialogOpen)
    }


    // ---------------------OTP LOGIC -------------------------------------


    const formatTime = () => {
        const minutes = Math.floor(timer / 60);
        const seconds = timer % 60;
        return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    };


    const handleInputChange = (e: any, index: number) => {
        const value = e.target.value;

        if (!/^[0-9]$/.test(value) && value !== "") return;

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        // Move to the next input if a value is entered
        if (value && index < inputRefs.current.length - 1) {
            inputRefs.current[index + 1].focus();
        }

        // Check if all fields are filled and call verifyOTP
        if (newOtp.every((digit) => digit !== "")) {
            verifyOTP(newOtp);
        }
    };

    const handleKeyDown = (e: any, index:number) => {
        if (e.key === "Backspace") {
            const newOtp = [...otp];
            newOtp[index] = "";
            setOtp(newOtp);

            // Move to the previous input if it's empty
            if (!e.target.value && index > 0) {
                inputRefs.current[index - 1].focus();
            }
        }
    };

    const handlePaste = (e: any) => {
        e.preventDefault();
        const pasteData = e.clipboardData.getData('text').slice(0, 6);
        const newOtp = [...otp];

        pasteData.split('').forEach((char: any, i: number) => {
            if (inputRefs.current[i]) {
                inputRefs.current[i].value = char;
                newOtp[i] = char; // Update otp state with pasted value
            }
        });

        setOtp(newOtp);

        // Check if all fields are filled and call verifyOTP
        if (newOtp.every((digit) => digit !== "")) {
            verifyOTP(newOtp);
        }
    };

    const sendOTP = async () => {

        try {

            const { data } = await api.post("/site-user/sendOTP", {
                countryCode,
                phone,
            })

            if (data.success) {
                setMsg(data.message)

                setIsOTPSend(true)
                setTimer(120)  //2 Min
            } else {
                setMsg(data.message)
            }

            console.log(data)


        } catch (error) {
            console.log(error)
            setMsg("Something went wroung")
        }
    }

    const verifyOTP = async (otp:any) => {
        try {

            console.log("Verifying OTP:", otp.join(""));

            const { data } = await api.post("/site-user/verifyOTP", {
                countryCode,
                phone,
                otp: otp.join("")
            })

            if (data.success) {
                setMsg("")
                //Move to step 2
                setRegistrationStep(2)

            } else {
                setMsg(data.message)
            }



        } catch (error) {
            console.log("Something went wroung")

        }

    };

    const setCountryCode = (cCode: string) => {
        setValue("countryCode", cCode)
    }

    // ----------------------------------------------------------


    return (
        <div>
            <Dialog open={signupModal.isOpen} handler={handleToggleSignUpModal} size='lg' className='relative' dismiss={{
                enabled: false
            }}>

                <div className='absolute right-2 top-2 cursor-pointer'>
                    <IoMdClose size={25} onClick={handleCloseSignUpModal} title='Close' />
                </div>

                <DialogHeader>
                    <div className='text-center flex flex-col justify-center items-center w-full '>
                        <h2> {dialogType === "login" ? "Log in" : dialogType === "signup" ? "Sign up" : "Reset Password"}</h2>
                    </div>
                </DialogHeader>

                <DialogBody className=' p-0'>

                    {
                        dialogType === "login" ?
                            (
                                <Card className="shadow-none">
                                    <form onSubmit={handleSubmit(handleLogin)}>

                                        <CardBody className="flex flex-col gap-4">
                                            {/* <Input label="Email" type='email' name={"email"} size="lg" {...register("email", { required: true })} autoComplete={"false"} /> */}

                                            <div className="relative flex w-full">
                                                {/* <select className='outline-none w-[60px] sm:w-[80px] flex  items-center gap-2 border rounded-r-none rounded-l-md  border-blue-gray-200 bg-blue-gray-500/10 pl-3' value={countryCode}
                                                    {...register("countryCode")}
                                                >

                                                    <option value={countryCode}>{countryCode}</option>

                                                    {
                                                        countries?.map(({ name, code, dial_code }, index) => {
                                                            return (<option key={index} value={dial_code}> {`${dial_code} ${name}`}</option>)
                                                        })
                                                    }
                                                </select> */}

                                                <SelectCity countryCode={countryCode} setCountryCode={setCountryCode} />

                                                <Input label='Phone'
                                                    color='black'
                                                    className='login py-4 outline-none border rounded-l-none! appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none '
                                                    {...register("phone", { required: true, minLength: 10, maxLength: 10 })}
                                                    icon={<FaPhone />}
                                                    type='number'
                                                    inputMode="numeric"
                                                    containerProps={{
                                                        className: '!min-w-0'
                                                    }}
                                                />

                                            </div>

                                            <Input label="Password" className='login'  type={showPassword ? "text" : "password"} {...register("password", { required: true })}
                                                containerProps={{
                                                    className: '!min-w-0'
                                                }}
                                                color='black'
                                            />

                                            <div className=" flex flex-col sm:flex-row justify-between sm:items-center text-right">
                                                <Checkbox ripple={false} className='shadow-none text-sm ' label="Show password" onClick={e => setShowPassword(!showPassword)} defaultChecked={false} />

                                                <span className='text-sm cursor-pointer link font-[500]' onClick={e => setDialogType("resetPassword")}>Forgot password?</span>

                                            </div>
                                        </CardBody>
                                        <CardFooter className="pt-0">
                                            <Button fullWidth className='bg-primary' type='submit' onClick={e => handleSubmit(handleLogin)}>
                                                Log In
                                            </Button>
                                            <p className="text-sm mt-6 flex justify-center">
                                                Don&apos;t have an account?
                                                <span
                                                   
                                                    className="cursor-pointer ml-1 font-bold text-sm"
                                                    onClick={e => setDialogType("signup")}

                                                >
                                                    Sign up
                                                </span>
                                            </p>
                                        </CardFooter>
                                    </form>
                                </Card>
                            ) : dialogType === "signup" ? (
                                <Card className="shadow-none">
                                    <form onSubmit={handleSubmit(handleLogin)}>

                                        {
                                            registrationStep === 1 ? (
                                                // User OTP Verification step
                                                <CardBody className="flex flex-col gap-4">

                                                    <div className="relative flex w-full ">
                                                        <select className='w-[60px] sm:w-[80px] flex  items-center gap-2 border rounded-r-none rounded-l-md  border-blue-gray-200 bg-blue-gray-500/10 pl-3' value={countryCode}
                                                            {...register("countryCode")}
                                                        >

                                                            <option value={countryCode}>{countryCode}</option>

                                                            {
                                                                countries?.map(({ name, code, dial_code }, index) => {
                                                                    return (<option key={index} value={dial_code}> {`${dial_code} ${name}`}</option>)
                                                                })
                                                            }
                                                        </select>

                                                        <Input label='Phone'
                                                            size='lg'
                                                            className=' rounded-l-none appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none '
                                                            {...register("phone", { required: true, minLength: 10, maxLength: 10 })}
                                                            icon={<FaPhone />}
                                                            type='number'
                                                            inputMode="numeric"
                                                            containerProps={{
                                                                className: '!min-w-0'
                                                            }}
                                                        />

                                                    </div>

                                                    {
                                                        !isOTPSent && (
                                                            <span className="text-center cursor-pointer px-4 py-1 mt-2 text-white bg-blue-500 rounded-md hover:bg-blue-600 focus:outline-none" onClick={sendOTP}>
                                                                Send OTP
                                                            </span>
                                                        )
                                                    }

                                                    {/* Show the error or success msg. */}
                                                    <div>
                                                        <p className='text-green-600 font-medium text-center' >{msg}</p>
                                                    </div>


                                                    {/* OTP Input and resend btn, show only when top is already sent. */}
                                                    {
                                                        isOTPSent && (
                                                            <div className="flex flex-col items-center">
                                                                <div className="flex gap-2 mb-4">
                                                                    {Array(6).fill('').map((_, index) => (
                                                                        <input
                                                                            key={index}
                                                                            type="text"
                                                                            maxLength={1}
                                                                            ref={(el: any) => (inputRefs.current[index] = el)}
                                                                            onChange={(e) => handleInputChange(e, index)}
                                                                            onKeyDown={(e) => handleKeyDown(e, index)}
                                                                            onPaste={handlePaste}
                                                                            className="w-10 h-10 text-center text-lg border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"
                                                                        />
                                                                    ))}
                                                                </div>
                                                                <div className="text-gray-500 text-sm">

                                                                    {
                                                                        isOTPSent && (
                                                                            <>
                                                                                {timer > 0 ? (
                                                                                    <span className=''>Time remaining: {formatTime()}</span>
                                                                                ) : (

                                                                                    <span className="text-center p-2 cursor-pointer" onClick={sendOTP}>Resend OTP</span>
                                                                                )}
                                                                            </>

                                                                        )
                                                                    }

                                                                </div>
                                                            </div>)
                                                    }
                                                </CardBody>
                                            ) : (
                                                // RegistrationStep === 2  ---> User Creation step
                                                <CardBody className="flex flex-col gap-4">


                                                    <Input label='Name' size='lg' {...register("name", { required: true })} icon={<FaUser />}
                                                        containerProps={{
                                                            className: '!min-w-0'
                                                        }}
                                                    />




                                                    <Input label="Email" type='email' {...register("email", { required: true })} size="lg" icon={<FaVoicemail />}
                                                        containerProps={{
                                                            className: '!min-w-0'
                                                        }}
                                                    />


                                                    <Input type={showPassword ? "text" : "password"} label="Password" {...register("password", { required: true })} icon={<RiLockPasswordFill />}
                                                        containerProps={{
                                                            className: '!min-w-0'
                                                        }}
                                                    />


                                                    <div className="flex  justify-between items-center text-right">
                                                        <Checkbox ripple={false} className='shadow-none' label={"Show password"} onChange={e => setShowPassword(!showPassword)} defaultChecked={false} />

                                                    </div>



                                                    <Button fullWidth className='bg-primary' type='submit' onClick={e => handleSubmit(handleLogin)}>
                                                        Sign UP
                                                    </Button>

                                                </CardBody>
                                            )
                                        }


                                        <CardFooter className="pt-0">
                                            {/* <Button variant="fill" fullWidth className='bg-primary' type='submit'>
                                                Sign Up
                                            </Button> */}
                                            <p className="mt-6 flex justify-center text-sm">
                                                Already have an account?
                                                <p
                                                    className="ml-1 font-bold cursor-pointer text-sm "
                                                    onClick={e => setDialogType("login")}

                                                >
                                                    Login
                                                </p>
                                            </p>
                                        </CardFooter>
                                    </form>
                                </Card>
                            ) :
                                <ForgotPassword setDialogType={setDialogType} />
                    }

                </DialogBody>
            </Dialog>
        </div >
    )
}

export default LoginModal