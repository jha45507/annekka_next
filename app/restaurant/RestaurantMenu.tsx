import Link from "next/link";

const RestaurantMenu = () => {
    const TABLE_HEAD = ["Food Items", "Rate (₹)"];

    return (
        <div className='wrapper'>
            <div className='grid md:grid-cols-2 gap-5 overflow-hidden'>
                {/* Commenting out the breakfast table */}
                {/*
                <Card className="h-full w-full ">
                    <div>
                        <h2 className='heading-sm'>Breakfast</h2>
                    </div>
                    <table className="w-full min-w-max table-auto text-left">
                        <thead>
                            <tr>
                                {TABLE_HEAD.map((head) => (
                                    <th key={head} className="border-b border-blue-gray-100 bg-blue-gray-50 p-4">
                                        <p
                                            variant="small"
                                            color="blue-gray"
                                            className="font-normal leading-none opacity-70"
                                        >
                                            {head}
                                        </p>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {mealsBreakfast.map(({ item, price,  }, index) => (
                                <tr key={item} className="even:bg-blue-gray-50/50">
                                    <td className="p-4">
                                        <p variant="small" color="blue-gray" className="font-normal para-sm">
                                            {item}
                                        </p>
                                    </td>
                                    <td className="p-4">
                                        <p variant="small" color="blue-gray" className="para-sm font-normal">
                                            {price}
                                        </p>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </Card>
                */}

                {/* Commenting out the lunch and dinner table */}
                {/*
                <Card className="h-full w-full overflow-hidden">
                    <div>
                        <h2 className='heading-sm'>Lunch & Dinner</h2>
                    </div>
                    <table className="w-full min-w-max table-auto text-left">
                        <thead>
                            <tr>
                                {TABLE_HEAD.map((head) => (
                                    <th key={head} className="border-b border-blue-gray-100 bg-blue-gray-50 p-4">
                                        <p
                                            variant="small"
                                            color="blue-gray"
                                            className="font-normal leading-none opacity-70"
                                        >
                                            {head}
                                        </p>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {meals.map(({ item, price,  }, index) => (
                                <tr key={item} className="even:bg-blue-gray-50/50">
                                    <td className="p-4">
                                        <p variant="small" color="blue-gray" className="font-normal para-sm">
                                            {item}
                                        </p>
                                    </td>
                                    <td className="p-4">
                                        <p variant="small" color="blue-gray" className="font-normal para-sm">
                                            {price}
                                        </p>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </Card>
                */}
            </div>

            <div className='mt-5'>
                <p className='font-medium'>You can download the full menu from the link below:</p>
                <Link href="/menu.pdf" target="_blank" className='text-blue-500 underline'>Download Menu</Link>
            </div>

            <div className='warring mt-5'>
                <p className='font-medium'>Note:</p>
                <ol className='flex flex-col gap-2 mt-2'>
                    <li className='para-sm list-decimal list-inside'>OUTSIDE FOOD IS STRICTLY PROHIBITED</li>
                    <li className='para-sm list-decimal list-inside'>ORDER ONCE GIVEN, CANNOT BE CANCELLED AFTER STARTING OF PROCESS</li>
                    <li className='para-sm list-decimal list-inside'>IT WILL TAKE 15 TO 20 MINUTES FOR SERVICE AS EVERYTHING IS PREPARED FRESH</li>
                    <li className='para-sm list-decimal list-inside'>ROOM SERVICE IS NOT AVAILABLE</li>
                </ol>
            </div>
        </div>
    )
}

export default RestaurantMenu;