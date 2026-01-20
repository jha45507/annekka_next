// app/sitemap/page.tsx
import Link from "next/link";
import route from "../../lib/staticRoutes.json";
import BackendURI from "@/utils/BackendURI";

const apiUrl = BackendURI;
type Blog = {
  title: string;
  slug: string;
};

async function getBlogs(): Promise<{success: boolean, data: any}> {
  const res = await fetch(`${apiUrl}/annekaaBlog/website`, {
    cache: "no-store",
  });

  return res.json();
}

async function getPages(): Promise<Blog[]> {
  const res = await fetch(`${apiUrl}/api/page`, {
    cache: "no-store",
  });

  return res.json();
}


export default async function Page() {
  const data:{success: boolean, data: any} = await getBlogs();
  const blogs = data?.success ? data?.data?.blogs as Blog[] : [];
//   const pages: any = await getPages();
  const staticPages = route.map((route) => ({
    slug: `${route.slug}`,
    updatedAt: route.updatedAt

  }))
  const totalUrls = await [ ...blogs] || [];
  return (
    <main className="max-w-11/12 md:max-w-9/12 mx-auto px-5 py-10">
      <h1 className="text-3xl font-bold mb-6">XML Sitemap</h1>

      {/* Blog Pages */}
      <section>
        {/* <h2 className="text-xl font-semibold mb-3">Articles</h2> */}
        <div className="w-full">

          {/* <!-- Header --> */}
          <div className="grid grid-cols-1 md:grid-cols-[80px_1fr_220px] p-5 bg-gray-100 border-b font-semibold">
            <div>No.</div>
            <div>Sitemap</div>
            <div>Last Modified</div>
          </div>

          {/* <!-- Body --> */}
          <div className="[&>*:nth-child(odd)]:bg-white
              [&>*:nth-child(even)]:bg-gray-100">
            {
              staticPages.map((item: any, i: number) => {
                
                  return (
                    <div key={i} className="grid grid-cols-1 space-y-2 md:space-y-0 md:grid-cols-[80px_1fr_220px] px-5 py-3 border-b">
                      <div>{i + 1}.</div>
                      <div className="break-all text-blue-500 hover:underline">
                        <Link href={`${item.slug}`}>{item.slug}</Link>
                      </div>
                      <div>{item && new Date(item?.updatedAt ).toLocaleString('en-GB')}</div>
                    </div>
                  )
                }
              )
            }
            

            {/* {
              pages?.data.map((item: any, i: number) => {
                return (
                  <div key={i} className="grid grid-cols-[80px_1fr_220px] px-5 py-3 border-b">
                    <div>{i + staticPages.length}.</div>
                    <div className="break-all hover:text-blue-500 hover:underline">
                      <Link href={`/${item.slug}`}>/{item.slug}</Link>
                    </div>
                    <div>{item && new Date(item?.updatedAt ).toLocaleString('en-GB')}</div>
                  </div>
                )                
              })
            } */}

            {
              totalUrls?.map((item: any, i: number) => {
                
                  return (
                    <div key={i} className="grid grid-cols-1 space-y-2 md:space-y-0 md:grid-cols-[80px_1fr_220px] px-5 py-3 border-b">
                      <div>{i +  staticPages.length }.</div>
                      <div className="break-all text-blue-500 pr-10 hover:underline"><Link href={`/blog/${item.slug}`}>/blog/{item.slug}</Link></div>
                      <div>{item && new Date(item?.updatedAt ).toLocaleString('en-GB')}</div>
                    </div>
                  )
                }
              )
            }
          </div>
        </div>
      </section>
    </main>
  );
}
