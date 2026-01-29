import { Helmet } from 'react-helmet';

const BlogHelmet = ({ blogData, slug, assetUrl }) => {
    return (
        <Helmet>
            <title>{blogData?.metaTitle || "Annekaa Heights, A Blissful Retreat for Spiritual Escapes"}</title>
            <meta name="description" content={blogData?.metaDescription} />
            <link rel="canonical" href={`https://www.annekaaheights.com/blog/${slug}`} />
            
            {/* Facebook Meta Tags */}
            <meta property="og:locale" content="en_US" />
            <meta property="og:type" content="website" />
            <meta property="og:url" content={`https://www.annekaaheights.com/blog/${slug}`} />
            <meta property="og:site_name" content="Annekaa Heights" />
            <meta property="article:publisher" content="https://www.facebook.com/annekaaheights" />
            <meta property="og:title" content={blogData?.metaTitle || "Annekaa Heights, A Blissful Retreat for Spiritual Escapes"} />
            <meta property="og:description" content={blogData?.metaDescription || "Find peace and relaxation at Annekaa Heights, where spiritual growth and wellness meet luxurious accommodations and personalized services."} />
            <meta property="og:image" content={blogData?.thumbnail ? `${assetUrl}${blogData?.thumbnail}` : "https://www.annekaaheights.com/images/herobanner/book-annekaa-heights-now.jpg"} />
            
            {/* Twitter Meta Tags */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta property="twitter:domain" content="annekaaheights.com" />
            <meta name="twitter:site" content="@Annekaa_Heights" />
            <meta name="twitter:url" content={`https://www.annekaaheights.com/blog/${slug}`} />
            <meta name="twitter:title" content={blogData?.metaTitle || "Annekaa Heights, A Blissful Retreat for Spiritual Escapes"} />
            <meta name="twitter:description" content={blogData?.metaDescription || "Find peace and relaxation at Annekaa Heights, where spiritual growth and wellness meet luxurious accommodations and personalized services."} />
            <meta name="twitter:image" content={blogData?.thumbnail ? `${assetUrl}${blogData?.thumbnail}` : "https://www.annekaaheights.com/images/herobanner/book-annekaa-heights-now.jpg"} />

            
            {/* Article Schema */}
            <script type="application/ld+json">
            {JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Article",
                "mainEntityOfPage": {
                    "@type": "WebPage",
                    "@id": `https://www.annekaaheights.com/blog/${slug}`
                },
                "headline": blogData?.metaTitle || blogData?.title || "Annekaa Heights, A Blissful Retreat for Spiritual Escapes",
                "description": blogData?.metaDescription || "Find peace and relaxation at Annekaa Heights, where spiritual growth and wellness meet luxurious accommodations and personalized services.",
                "image": blogData?.thumbnail ? `${assetUrl}${blogData?.thumbnail}` : "https://www.annekaaheights.com/images/herobanner/book-annekaa-heights-now.jpg",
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
            })}
            </script>
        </Helmet>
    );
};

export default BlogHelmet;
