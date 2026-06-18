
import { Card, CardHeader, CardBody, CardFooter } from '@/components/common/UI-Element';
import Img from '@/components/Image';
import { formatDate } from '@/utils/dateCalculationFunction';
import publicAssets from '@/utils/publicApi';
import Link from 'next/link';
import { IoTime } from "react-icons/io5";


export const BlogCard = ({blog}: any)=>{

  const assetUrl = publicAssets;

  return (
    <Link href={`/blog/${blog.slug}`} className='cursor-pointer z-0 '>
      <Card className='overflow-hidden group bg-clip-border bg-[#e9f3f8]!'>
        <CardHeader floated={false} className='m-4'>
          <Img src={assetUrl + blog?.thumbnail} alt={blog.slug} width={458} height={327} priority className='w-full h-auto transition-transform duration-300 group-hover:scale-105'
            
          />
        </CardHeader>
        <CardBody>
          <h2 className='text-[14px] sm:text-[16px] text-[#525252]! font-medium!'>
            {blog.title}
          </h2>
        </CardBody>
        <CardFooter className='py-t-0'>
          <div className='flex items-center gap-2'>
            <IoTime className='text-[#525252]!'/>
            <p className='font-normal text-[14px] sm:text-[16px] text-[#525252]! text-sm'>{formatDate(blog?.createdAt)}</p>
          </div>
        </CardFooter>
      </Card>
    </Link>
  )
}


export default BlogCard