import publicAssets from "@/utils/publicApi";
import { Helmet } from "react-helmet";

const SpacePageHelmet = ({ pageData, slug }: any) => {

    const assetUrl = publicAssets;
    const bannerUrl = encodeURI(`${assetUrl}${pageData?.headerBanner}`);

    return (
        <Helmet>

            <title>{pageData?.metaTitle || "Page Not Found"}</title>
            <meta name="description" content={pageData?.metaDescription} />

            <link rel="canonical" href={window.location.href} />

            {/* Facebook Meta Tags */}
            <meta property="og:locale" content="en_US" />
            <meta property="og:type" content="website" />
            <meta property="og:url" content={window.location.href} />
            {/* <meta property="og:url" content={`https://www.annekaaheights.com/space/${slug}`} /> */}
            <meta property="og:site_name" content="Annekaa Heights" />
            <meta property="article:publisher" content="https://www.facebook.com/annekaaheights" />
            <meta property="og:title" content={pageData?.metaTitle} />
            <meta property="og:description" content={pageData?.metaDescription} />
            <meta property="og:image" content={bannerUrl} />

            {/* Twitter Meta Tags */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta property="twitter:domain" content="annekaaheights.com" />
            <meta name="twitter:site" content="@Annekaa_Heights" />
            <meta name="twitter:url" content={window.location.href} />
            {/* <meta name="twitter:url" content={`https://www.annekaaheights.com/space/${slug}`} /> */}
            <meta name="twitter:title" content={pageData?.metaTitle} />
            <meta name="twitter:description" content={pageData?.metaDescription} />
            <meta name="twitter:image" content={bannerUrl} />
        </Helmet>
    )
}

export default SpacePageHelmet