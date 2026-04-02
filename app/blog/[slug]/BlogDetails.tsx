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

        <script  type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(getBlogSchema( blogData, "https://chaardham.s3.ap-south-1.amazonaws.com/public/", slug)) }}
        />

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQSchema(blogData?.faqs)) }} />
        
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

const getBlogSchema = (blogData:any, ImgURI:any, slug:any) => {
    const schema =  {
                "@context": "https://schema.org",
                "@type": "Article",
                "mainEntityOfPage": {
                    "@type": "WebPage",
                    "@id": `https://www.annekaaheights.com/blog/${slug}`
                },
                "headline": blogData?.metaTitle || blogData?.title || "Annekaa Heights, A Blissful Retreat for Spiritual Escapes",
                "description": blogData?.metaDescription || "Find peace and relaxation at Annekaa Heights, where spiritual growth and wellness meet luxurious accommodations and personalized services.",
                "image": blogData?.thumbnail?.length > 0 ? ImgURI + blogData?.thumbnail?.replaceAll(" ", "%20") : "https://www.annekaaheights.com/images/herobanner/book-annekaa-heights-now.jpg",
                "author": {
                    "@type": "Person",
                    "name": blogData?.author?.name || "Annekaa Heights",
                    "url": "https://www.annekaaheights.com/"
                },
                "publisher": {
                    "@type": "Organization",
                    "name": "Annekaa Heights",
                    "logo": {
                        "@type": "ImageObject",
                        "url": "https://www.annekaaheights.com/logo/annekaa-heights-logo.png"
                    }
                },
                "datePublished": blogData?.createdAt ? new Date(blogData.createdAt).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
                "dateModified": blogData?.updatedAt ? new Date(blogData.updatedAt).toISOString().split('T')[0] : new Date().toISOString().split('T')[0]
            }

            return schema;
  }

type FAQItem = {
  question: string;
  answer: string;
};

export const FAQSchema = (faq: FAQItem[] = []) => {
  const faqEntities = faq
    .filter(item => item?.question && item?.answer) // remove invalid items
    .map(item => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    }));

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqEntities,
  };
};