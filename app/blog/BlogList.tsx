
import BackendURI from '@/utils/BackendURI';
import BlogCard from './BlogCard'
import { asyncFetchApi } from '@/utils/asyncFetchApi'


const BlogList = async () => {
    const req = await fetch(BackendURI + "/annekaaBlog/website",{ cache: "no-store"});   
    const data = await req.json();
    const blogs = data?.data?.blogs;

  return (
    <div className='section'>
        <div className="wrapper">
            <h1 className='heading-secoundary  text-4xl font-[500] text-left text-primary'>Out latest blogs:</h1>

            <div className="blog-container grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mt-10">
                {
                    blogs?.map((blog: any, i: number)=>{
                        return <BlogCard blog={blog} key={i}/>
                    })
                }
            </div>
        </div>
    </div>
  )
}

export default BlogList;