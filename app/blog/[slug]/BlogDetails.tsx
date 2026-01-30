'use client';
import Comment from '../../../components/common/Comment';
import BlogFaqs from './BlogFaqs';
import { useEffect, useState } from "react";
import api from "../../../utils/apiRequest";
import { formatDate } from '../../../utils/dateCalculationFunction';
import BlogHelmet from './BlogHelmet';
import { InlineShareButtons } from 'sharethis-reactjs';
import publicAssets from '@/utils/publicApi';
import PageContent from '@/app/[slug]/PageContent';

const BlogDetails = ({slug}: any) => {
    // const params = useParams();
    const [blogData, setBlogData] = useState<any>({})

    useEffect(() => {
        const fetchBlogDetails = async () => {
            const { data } = await api.get(`/annekaaBlog/slug/${slug}`);
            if (data?.success) {
                setBlogData(data?.data)
            }
        }
        fetchBlogDetails();
    }, [])

    const assetUrl = publicAssets;
    
    return (
        <>
            {/* Dynamic page meta title and description */}
            {/* <BlogHelmet blogData={blogData} slug={slug} assetUrl={assetUrl} /> */}
            <div className=' !max-w-[50rem] m-auto px-2'>
                <div>
                    <h1 className='heading mt-10'>{blogData?.title}</h1>
                </div>
                <div className="banner relative">
                    <img
                        src={assetUrl + blogData?.thumbnail}
                        className='w-full h-full  mx-auto mt-5'
                        width={700}         //no use
                        height={500}        //no use
                        alt={blogData?.imageAltTag ?? blogData?.title}
                    />
                </div>
                <div className="blog-meta flex items-center gap-5 w-full p-2">
                    <p className='para-sm flex items-center gap-2'>Author :
                        <img src={"/logo/favicon2.jpg"} alt="blog author" width={50} height={50} className='w-4 h-4  ' />
                        {blogData?.author?.name}
                        {/* <img src={assetUrl + blogData?.author?.profileUrl} alt="blog author" width={50} height={50} className='w-7 h-7 rounded-full border  ' />
                        {blogData?.author?.name} */}
                    </p>
                    <p className='para-sm'>{formatDate(blogData?.createdAt)}</p>
                    {/* <MdShare size={20} fill='gray' className='cursor-pointer ml-auto' /> */}
                </div>
                <PageContent pageContent={blogData?.content} />
                {/* Display FAQs if available */}
                <BlogFaqs faqs={blogData?.faqs} />

                <InlineShareButtons
                    config={{
                        alignment: 'center',
                        color: 'social',
                        enabled: true,
                        font_size: 16,
                        labels: 'cta',
                        language: 'en',
                        networks: ['whatsapp', 'linkedin', 'messenger', 'facebook', 'twitter', 'pinterest', 'email'],
                        padding: 12,
                        radius: 4,
                        show_total: true,
                        size: 40,
                    }}
                />
                <Comment slug={slug} />
            </div>
        </>
    )
}

export default BlogDetails;