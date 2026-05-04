"use client"

import { Button, Card, CardBody } from '@/components/common/UI-Element'
import api from '@/utils/apiRequest'
import React, { useState } from 'react'
import { useForm } from 'react-hook-form'

// ─── Star Rating Component ────────────────────────────────────────────────────
const StarRating = ({ name, register, setValue, watch }: any) => {
    const value = watch(name) || 0

    return (
        <div className="flex gap-1 w-1/2">
            {[1, 2, 3, 4, 5].map((star) => (
                <button
                    key={star}
                    type="button"
                    onClick={() => setValue(name, star)}
                    className={`text-2xl transition-colors ${star <= value ? 'text-yellow-600' : 'text-gray-400'} hover:text-yellow-500`}
                    aria-label={`${star} star`}
                >
                    ★
                </button>
            ))}
            <input type="hidden" {...register(name, { required: true, min: 1 })} />
        </div>
    )
}

// ─── Section Heading ──────────────────────────────────────────────────────────
const SectionHeading = ({ title }: { title: string }) => (
    <div className="mb-4">
        <h2 className="heading-sm">{title}</h2>
        <hr className="h-[2px] bg-primary mt-1 w-16" />
    </div>
)

// ─── Main Form ────────────────────────────────────────────────────────────────
const FeedbackForm = () => {
    const [loading, setLoading] = useState(false)
    const [submitted, setSubmitted] = useState(false)
    const [errorMsg, setErrorMsg] = useState("")

    const { register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm({
        defaultValues: {
            name: "",
            mobile: "",
            dateOfVisit: "",
            purposeOfVisit: [],
            heardFrom: "",
            
            overallStay: 0,
            roomComfort: 0,
            staffBehavior: 0,
            foodBreakfast: 0,
            locationAndAccessibility: 0,

            likedMost: "",
            improvements: "",
            suggestions: "",
            suggestionsDescription: "",

            recommend: "",
            revisit: "",
            updates: "",
        }
    })

    const suggestions = watch("suggestions")

    const ratingCategories = [
        { label: "Overall Stay",       name: "overallStay" },
        { label: "Room Comfort",        name: "roomComfort" },
        { label: "Staff Behavior",        name: "staffBehavior" },
        { label: "Food / Breakfast",           name: "foodBreakfast" },
        { label: "Location & Accessibility",    name: "locationAndAccessibility" },

    ]


    const onSubmit = async (data: any) => {
        setErrorMsg("")
        try {
            setLoading(true)
            // TODO: Replace with the actual API endpoint
            await api.post("/annekaa-heights/feedback", data)
            setSubmitted(true)
            reset()
        } catch (error) {
            console.error(error)
            setErrorMsg("Something went wrong. Please try again.")
        } finally {
            setLoading(false)
        }
    }

    if (submitted) {
        return (
            <div className="section">
                <div className="wrapper">
                    <Card className="max-w-2xl mx-auto text-center bg-bg">
                        <CardBody className="py-16 px-8">
                            <div className="text-6xl mb-4">🙏</div>
                            <h2 className="heading-md text-primary mb-3">Thank you for your valuable feedback!</h2>
                            <p className="para-sm text-para">
                               We appreciate your time and hope to welcome you again soon.
                            </p>
                            <button
                                className="btn-dark mt-8 inline-block px-4"
                                onClick={() => setSubmitted(false)}
                            >
                                Submit Another Response
                            </button>
                        </CardBody>
                    </Card>
                </div>
            </div>
        )
    }

    return (
        <div className="section max-w-[90%] m-auto">
            <div className="wrapper">
                <h3 className="heading-secoundary">ANNEKAAA HEIGHTS – GUEST FEEDBACK FORM</h3>
                {/* <p className="para-sm mt-2 mb-8">
                    Your feedback helps us serve you better. Please take a moment to share your experience at Chaar Dham Temple, Vrindavan.
                </p> */}

                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-8">

                    {/* ── Visitor Details ─────────────────────────────── */}
                    <Card className="bg-bg">
                        <CardBody>
                            <SectionHeading title="GUEST DETAILS" />
                            <div className="flex flex-col gap-5">

                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div className="flex flex-col gap-1">
                                        <label className="para-sm font-[500]">Name <span className="text-primary">*</span></label>
                                        <input
                                            type="text"
                                            placeholder="Your full name"
                                            className="py-2 px-4 rounded-xl outline-none border border-gray-200 w-full"
                                            {...register("name", { required: true })}
                                        />
                                        {errors.name && <span className="text-red-500 text-xs">Name is required</span>}
                                    </div>
                                    <div className="flex flex-col gap-1">
                                        <label className="para-sm font-[500]">Mobile Number <span className="text-primary">*</span></label>
                                        <input
                                            type="tel"
                                            placeholder="+91 XXXXX XXXXX"
                                            className="py-2 px-4 rounded-xl outline-none border border-gray-200 w-full"
                                            {...register("mobile", { required: true, pattern: /^[0-9+\-\s]{7,15}$/ })}
                                        />
                                        {errors.mobile && <span className="text-red-500 text-xs">Valid mobile number is required</span>}
                                    </div>
                                </div>

                                <div className="flex flex-col gap-1">
                                    <label className="para-sm font-[500]">Date of Visit <span className="text-primary">*</span></label>
                                    <input
                                        type="date"
                                        className="py-2 px-4 rounded-xl outline-none border border-gray-200 w-full sm:w-1/2"
                                        {...register("dateOfVisit", { required: true })}
                                    />
                                    {errors.dateOfVisit && <span className="text-red-500 text-xs">Date of visit is required</span>}
                                </div>

                                <div className="flex flex-col gap-2">
                                    <label className="para-sm font-[500]">Purpose of Visit <span className="text-primary">*</span></label>
                                    <div className="flex flex-wrap gap-4">
                                        {["Pilgrimage", "Business Trip", "Family Trip", "Festival", "Other"].map((option) => (
                                            <label key={option} className="flex items-center gap-2 cursor-pointer para-sm">
                                                <input
                                                    type="checkbox"
                                                    value={option}
                                                    className="accent-primary w-4 h-4"
                                                    {...register("purposeOfVisit", { required: true })}
                                                />
                                                {option}
                                            </label>
                                        ))}
                                    </div>
                                    {errors.purposeOfVisit && <span className="text-red-500 text-xs">Please select your purpose of visit</span>}
                                </div>

                                <div className="flex flex-col gap-2">
                                    <label className="para-sm font-[500]">How did you hear about us?</label>
                                    <div className="flex flex-wrap gap-4">
                                        {["Google", "Friends", "Social Media", "Walk-in", "Other"].map((option) => (
                                            <label key={option} className="flex items-center gap-2 cursor-pointer para-sm">
                                                <input
                                                    type="radio"
                                                    value={option}
                                                    className="accent-primary w-4 h-4"
                                                    {...register("heardFrom")}
                                                />
                                                {option}
                                            </label>
                                        ))}
                                    </div>
                                </div>

                            </div>
                        </CardBody>
                    </Card>

                    {/* ── Star Ratings ─────────────────────────────────── */}
                    <Card className="bg-bg">
                        <CardBody>
                            <SectionHeading title="STAR RATINGS" />
                            <p className="para-sm text-subtle mb-4"> <span className='text-yellow-600'>★</span> = Poor &nbsp; <span className='text-yellow-600'>★★</span> = Fair &nbsp; <span className='text-yellow-600'>★★★</span> = Good &nbsp; <span className='text-yellow-600'>★★★★</span> = Very Good &nbsp; <span className='text-yellow-600'>★★★★★</span> = Excellent</p>
                            <div className="flex flex-col gap-4">
                                {ratingCategories.map(({ label, name }) => (
                                    <div key={name} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-3 border-b border-gray-100 last:border-0">
                                        <span className="para-sm font-[500] min-w-[200px]">{label}</span>
                                        <StarRating
                                            name={name}
                                            register={register}
                                            setValue={setValue}
                                            watch={watch}
                                        />
                                    </div>
                                ))}
                            </div>
                            {(errors.overallStay || errors.roomComfort || errors.staffBehavior || errors.foodBreakfast || errors.locationAndAccessibility) && (
                                <span className="text-red-500 text-xs mt-2 block">Please rate all categories</span>
                            )}
                        </CardBody>
                    </Card>

                    {/* ── Services Availed ─────────────────────────────── */}
                    {/* <Card className="bg-bg">
                        <CardBody>
                            <SectionHeading title="Services Availed" />
                            <p className="para-sm text-subtle mb-4">Select all services you used during your visit.</p>
                            <div className="flex flex-wrap gap-4">
                                {servicesList.map((service) => (
                                    <label key={service} className="flex items-center gap-2 cursor-pointer para-sm">
                                        <input
                                            type="checkbox"
                                            value={service}
                                            className="accent-primary w-4 h-4"
                                            {...register("services")}
                                        />
                                        {service}
                                    </label>
                                ))}
                            </div>
                        </CardBody>
                    </Card> */}

                    {/* ── Your Feedback ────────────────────────────────── */}
                    <Card className="bg-bg">
                        <CardBody>
                            <SectionHeading title="Your Feedback" />
                            <div className="flex flex-col gap-5">

                                <div className="flex flex-col gap-1">
                                    <label className="para-sm font-[500]">What did you like most about your stay?</label>
                                    <textarea
                                        rows={3}
                                        placeholder="Share the highlights of your experience..."
                                        className="py-2 px-4 rounded-xl outline-none border border-gray-200 w-full resize-none"
                                        {...register("likedMost")}
                                    />
                                </div>

                                <div className="flex flex-col gap-1">
                                    <label className="para-sm font-[500]">What can we improve?</label>
                                    <textarea
                                        rows={3}
                                        placeholder="Help us serve you better..."
                                        className="py-2 px-4 rounded-xl outline-none border border-gray-200 w-full resize-none"
                                        {...register("improvements")}
                                    />
                                </div>

                                <div className="flex flex-col gap-2">
                                    <label className="para-sm font-[500]">Any other suggestions or comments?</label>
                                    <div className="flex gap-6">
                                        {["Yes", "No"].map((opt) => (
                                            <label key={opt} className="flex items-center gap-2 cursor-pointer para-sm">
                                                <input
                                                    type="radio"
                                                    value={opt}
                                                    className="accent-primary w-4 h-4"
                                                    {...register("suggestions")}
                                                />
                                                {opt}
                                            </label>
                                        ))}
                                    </div>
                                    {suggestions === "Yes" && (
                                        <textarea
                                            rows={2}
                                            placeholder="Please describe the difficulty you faced..."
                                            className="py-2 px-4 rounded-xl outline-none border border-gray-200 w-full resize-none mt-2"
                                            {...register("suggestionsDescription", { required: suggestions === "Yes" })}
                                        />
                                    )}
                                </div>
                             

                            </div>
                        </CardBody>
                    </Card>

                    {/* ── Recommendations ──────────────────────────────── */}
                    <Card className="bg-bg">
                        <CardBody>
                            <SectionHeading title="Recommendations" />
                            <div className="flex flex-col gap-5">

                                <div className="flex flex-col gap-2">
                                    <label className="para-sm font-[500]">Would you recommend Annekaaa Heights to others?</label>
                                    <div className="flex flex-wrap gap-4">
                                        {["Yes", "No", "Maybe"].map((opt) => (
                                            <label key={opt} className="flex items-center gap-2 cursor-pointer para-sm">
                                                <input
                                                    type="radio"
                                                    value={opt}
                                                    className="accent-primary w-4 h-4"
                                                    {...register("recommend")}
                                                />
                                                {opt}
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex flex-col gap-2">
                                    <label className="para-sm font-[500]">How likely are you to stay with us again?</label>
                                    <div className="flex flex-wrap gap-4">
                                        {["Very Likely", "Likely", "Neutral", "Unlikely"].map((opt) => (
                                            <label key={opt} className="flex items-center gap-2 cursor-pointer para-sm">
                                                <input
                                                    type="radio"
                                                    value={opt}
                                                    className="accent-primary w-4 h-4"
                                                    {...register("revisit")}
                                                />
                                                {opt}
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex flex-col gap-2">
                                    <label className="para-sm font-[500]">Would you like to receive offers & updates?</label>
                                    <div className="flex flex-wrap gap-4">
                                        {["Yes – WhatsApp", "Yes – Email", "No"].map((opt) => (
                                            <label key={opt} className="flex items-center gap-2 cursor-pointer para-sm">
                                                <input
                                                    type="radio"
                                                    value={opt}
                                                    className="accent-primary w-4 h-4"
                                                    {...register("updates")}
                                                />
                                                {opt}
                                            </label>
                                        ))}
                                    </div>
                                </div>

                            </div>
                        </CardBody>
                    </Card>

                    {/* ── Submit ───────────────────────────────────────── */}
                    <div className="text-center pb-8">
                        {errorMsg && <p className="text-red-500 para-sm mb-3">{errorMsg}</p>}
                        {(errors.name || errors.mobile || errors.dateOfVisit || errors.purposeOfVisit) && (
                            <p className="text-red-500 para-sm mb-3">Please fill in all required fields.</p>
                        )}
                        <Button
                            className="bg-primary"
                            size="lg"
                            loading={loading}
                            type="submit"
                        >
                            Submit Feedback
                        </Button>
                        <p className="para-sm text-subtle mt-4">
                            Jai Shri Radhe Radhe! 🙏 Annekaaa Heights Guest House, Vrindavan
                        </p>
                    </div>

                </form>
            </div>
        </div>
    )
}

export default FeedbackForm
