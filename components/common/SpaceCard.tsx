

import { FaCheck } from 'react-icons/fa'
import Link from "next/link";
import { formatNumber } from "@/utils/formatNumber";
import CardHeader from "./UI-Element/CardHeader";
import Card from "./UI-Element/Card";
import CardBody from "./UI-Element/CardBody";
import Button from './UI-Element/Button';
import Image from 'next/image';


const SpaceCard = ({ data } :any) => {

  const assetUrl = process.env.NEXT_PUBLIC_ASSET;

  return (
    <Link href={`/space/${data?.slug}`}>
      <Card className="overflow-hidden group ">
        <CardHeader floated={false} >
          <Image src={assetUrl + data?.images?.[0]} alt={data.name} style={{width:"100%",height:"auto"}} width={500} height={500} className="w-full transition-transform duration-300 group-hover:scale-105"  />
        </CardHeader>
        <CardBody className='flex flex-col gap-3'>
          <h2 className='heading-sm'>{data.name}</h2>

          <div>
            <ul className='flex gap-3 flex-wrap text-sm'>
              {
                data?.functions?.slice(0, 5)?.map((functionName: any, i:number) => {
                  return (<li key={i} className='text-sm px-2 '>{functionName}</li>)
                })
              }
              <li className='text-sm text-primary '>+{data?.functions?.length} more</li>


            </ul>
          </div>

          <div>
            <div className='flex flex-col gap-2'>
              <p className='flex items-center gap-2 font-bold text-green-800 text-xs '>
                <FaCheck /> {data?.minCapacity} - {data?.maxCapacity} Guests
              </p>
              <p className='flex items-center gap-2 font-bold text-green-800 text-xs '>
                <FaCheck /> {data?.hallSize} Sq.ft.
              </p>

            </div>
          </div>


          {/* <p className='para-sm'>Asperiores accusamus eveniet ratione deleniti earum enim, non totam consequatur aut voluptatum aliquam ex pariatur..</p> */}

          <div className='flex justify-between items-center'>
            <h2  color="blue-gray" className='heading-md text-primary!'> ₹{formatNumber(data?.halfDayPrice ? data?.halfDayPrice : data?.fullDayPrice)}</h2>
            <Button className='bg-primary'>Book</Button>
          </div>
        </CardBody>

      </Card>
    </Link>
  )
}


export default SpaceCard;