'use client'
import BackendURI from '@/utils/BackendURI';
import BlogCard from './BlogCard'
import { asyncFetchApi } from '@/utils/asyncFetchApi'
import { Pagination } from '@/components/common/UI-Element/pagination';
import { useEffect, useState } from 'react';
import { Row } from '@/components/common/UI-Element/pagination/page.demo';


const BlogList = () => {
    // const req = await fetch(BackendURI + `/annekaaBlog/website?limit=20&pg=1`,{ cache: "no-store"});   
    // let data = await req.json();
    // let blogs = data?.data?.blogs;
    const [page, setPage] = useState(1);

    const [data, setData] = useState<{ blogs: any[], count: number }>({ blogs: [], count: 0 });

    async function handlePagination() {
        const req = await fetch(BackendURI + `/annekaaBlog/website?limit=20&pg=${page}`, { cache: "no-store" });
        const data = await req.json();
        const blogs = data?.data?.blogs;

        setData({ blogs, count: Math.ceil(data?.data?.count / 20) });
        console.log(data.count)
    }

    useEffect(() => {
        handlePagination();
    }, [page])

    return (
        <div className='section'>
            <div className="wrapper">
                <h1 className='heading-secoundary  text-4xl font-[500] text-left text-primary'>Out latest blogs:</h1>

                <div className="blog-container grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mt-10">
                    {
                        data.blogs?.map((blog: any, i: number) => {
                            return <BlogCard blog={blog} key={i} />
                        })
                    }
                </div>
                <div className='mt-8 flex'>
                    <Row label="Pages:">
                        <Pagination
                            count={data.count}
                            defaultPage={1}
                            showFirstButton
                            showLastButton
                            variant="contained"
                            color="primary"
                            onChange={(e, p) => setPage(p)}
                        />
                    </Row>
                </div>
            </div>
        </div>
    )
}

export default BlogList;